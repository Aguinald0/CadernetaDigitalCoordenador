const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const path = require('path');
const store = require('./src/storage');

const app = express();
const PORT = process.env.PORT || 3000;
const roles = {
  Administrador: ['utilizadores', 'gestao'],
  'Coordenador de Turno': ['gestao', 'ocorrencias', 'medidas', 'historico'],
  Direcção: ['resumo']
};
const id = () => crypto.randomUUID();
const safeUser = ({ passwordHash, ...user }) => user;

async function ensureUsers() {
  const users = await store.read('utilizadores');
  if (users.length) return;
  const initial = [
    ['u1', 'Administrador', 'admin@escola.ao', 'admin123', ''],
    ['u2', 'Coordenador de Turno', 'coordenador@escola.ao', 'coord123', 'Manhã'],
    ['u3', 'Direcção', 'direccao@escola.ao', 'dir123', '']
  ];
  await store.write('utilizadores', await Promise.all(initial.map(async ([userId, perfil, email, password, turno]) => ({ id: userId, perfil, email, nome: perfil, turno, ativo: true, passwordHash: await bcrypt.hash(password, 10) }))));
}
const auth = (req, res, next) => req.session.user ? next() : res.status(401).json({ erro: 'A sessão terminou. Inicie sessão novamente.' });
const allow = (...permissions) => (req, res, next) => {
  if (!req.session.user || !permissions.some(permission => roles[req.session.user.perfil]?.includes(permission))) return res.status(403).json({ erro: 'O seu perfil não tem acesso a esta área.' });
  next();
};
const clean = value => typeof value === 'string' ? value.trim() : '';
const required = (body, fields) => fields.filter(field => !clean(body[field]));

app.use(express.json({ limit: '1mb' }));
app.use(session({ secret: process.env.SESSION_SECRET || 'troque-esta-chave-em-producao', resave: false, saveUninitialized: false, cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 8 * 60 * 60 * 1000 } }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/login', async (req, res) => {
  const email = clean(req.body.email).toLowerCase();
  const user = (await store.read('utilizadores')).find(item => item.email.toLowerCase() === email);
  if (!user || user.ativo === false || !await bcrypt.compare(req.body.password || '', user.passwordHash)) return res.status(401).json({ erro: 'Email ou palavra-passe incorrectos, ou conta desactivada. Confirme os dados e tente novamente.' });
  req.session.user = safeUser(user);
  res.json({ user: req.session.user, permissions: roles[user.perfil] || [] });
});
app.get('/api/me', (req, res) => req.session.user ? res.json({ user: req.session.user, permissions: roles[req.session.user.perfil] || [] }) : res.status(401).json({ erro: 'Sem sessão.' }));
app.post('/api/logout', auth, (req, res) => req.session.destroy(() => res.json({ ok: true })));
app.put('/api/profile', auth, async (req, res) => {
  const users = await store.read('utilizadores');
  const index = users.findIndex(user => user.id === req.session.user.id);
  if (index < 0) return res.status(404).json({ erro: 'A conta não foi encontrada.' });
  const user = users[index];
  const nome = clean(req.body.nome);
  if (!nome) return res.status(400).json({ erro: 'Introduza o seu nome de exibição.' });
  if (req.body.password || req.body.confirmPassword) {
    if (!await bcrypt.compare(req.body.currentPassword || '', user.passwordHash)) return res.status(400).json({ erro: 'A palavra-passe actual está incorrecta.' });
    if (typeof req.body.password !== 'string' || req.body.password.length < 8) return res.status(400).json({ erro: 'A nova palavra-passe deve ter pelo menos 8 caracteres.' });
    if (req.body.password !== req.body.confirmPassword) return res.status(400).json({ erro: 'A confirmação da palavra-passe não coincide.' });
    user.passwordHash = await bcrypt.hash(req.body.password, 10);
  }
  user.nome = nome;
  users[index] = user;
  await store.write('utilizadores', users);
  req.session.user = safeUser(user);
  res.json({ user: req.session.user, permissions: roles[user.perfil] || [] });
});

app.get('/api/bootstrap', auth, async (req, res) => {
  const perms = roles[req.session.user.perfil] || [];
  const result = {};
  for (const [key, permission] of [['turmas', 'gestao'], ['alunos', 'gestao'], ['ocorrencias', 'ocorrencias'], ['medidas', 'medidas'], ['utilizadores', 'utilizadores']]) {
    if (perms.includes(permission)) result[key] = key === 'utilizadores' ? (await store.read(key)).map(safeUser) : await store.read(key);
  }
  if (perms.includes('resumo')) {
    result.turmas = await store.read('turmas'); result.alunos = await store.read('alunos'); result.ocorrencias = await store.read('ocorrencias'); result.medidas = await store.read('medidas');
  }
  if (perms.includes('historico')) { result.alunos = await store.read('alunos'); result.turmas = await store.read('turmas'); result.ocorrencias = await store.read('ocorrencias'); result.medidas = await store.read('medidas'); }
  res.json(result);
});

app.post('/api/turmas', auth, allow('gestao'), async (req, res) => {
  const missing = required(req.body, ['nome', 'turno', 'curso', 'classe']);
  if (missing.length) return res.status(400).json({ erro: `Preencha os campos: ${missing.join(', ')}.` });
  if (!['Manhã','Tarde','Noite'].includes(req.body.turno)) return res.status(400).json({ erro: 'Seleccione Manhã, Tarde ou Noite como turno.' });
  const rows = await store.read('turmas'); const row = { id: id(), ativo: true, ...Object.fromEntries(['nome','turno','curso','classe'].map(k => [k, clean(req.body[k])])) }; rows.push(row); await store.write('turmas', rows); res.status(201).json(row);
});
app.put('/api/turmas/:id', auth, allow('gestao'), async (req, res) => {
  const rows = await store.read('turmas'); const ix = rows.findIndex(row => row.id === req.params.id); if (ix < 0) return res.status(404).json({ erro: 'Turma não encontrada.' });
  const updated = { ...rows[ix], ...Object.fromEntries(['nome','turno','curso','classe'].filter(k => req.body[k] !== undefined).map(k => [k, clean(req.body[k])])) };
  if (required(updated, ['nome','turno','curso','classe']).length || !['Manhã','Tarde','Noite'].includes(updated.turno)) return res.status(400).json({ erro: 'Preencha nome, curso e classe e seleccione um turno válido.' });
  rows[ix] = updated; await store.write('turmas', rows); res.json(rows[ix]);
});
app.delete('/api/turmas/:id', auth, allow('gestao'), async (req, res) => {
  const alunos = await store.read('alunos'); if (alunos.some(a => a.turmaId === req.params.id)) return res.status(409).json({ erro: 'Esta turma ainda tem alunos. Transfira ou remova os alunos antes de a apagar.' });
  const rows = await store.read('turmas'); const next = rows.filter(row => row.id !== req.params.id); if (next.length === rows.length) return res.status(404).json({ erro: 'Turma não encontrada.' }); await store.write('turmas', next); res.json({ ok: true });
});
app.patch('/api/turmas/:id', auth, allow('gestao'), async (req, res) => {
  const rows = await store.read('turmas'); const row = rows.find(item => item.id === req.params.id);
  if (!row) return res.status(404).json({ erro: 'Turma não encontrada.' });
  row.ativo = req.body.ativo === undefined ? row.ativo !== false : !!req.body.ativo;
  await store.write('turmas', rows); res.json(row);
});
app.post('/api/alunos', auth, allow('gestao'), async (req, res) => {
  const missing = required(req.body, ['nome','processo','turmaId','encarregado','contacto']); if (missing.length) return res.status(400).json({ erro: `Preencha os campos: ${missing.join(', ')}.` });
  const turmas = await store.read('turmas'); if (!turmas.some(t => t.id === req.body.turmaId)) return res.status(400).json({ erro: 'Seleccione uma turma existente.' });
  const rows = await store.read('alunos'); if (rows.some(a => a.processo === clean(req.body.processo))) return res.status(409).json({ erro: 'Este número de processo já está registado.' });
  const row = { id: id(), ...Object.fromEntries(['nome','processo','turmaId','encarregado','contacto'].map(k => [k, clean(req.body[k])])) }; rows.push(row); await store.write('alunos', rows); res.status(201).json(row);
});
app.put('/api/alunos/:id', auth, allow('gestao'), async (req, res) => {
  const rows = await store.read('alunos'); const ix = rows.findIndex(row => row.id === req.params.id); if (ix < 0) return res.status(404).json({ erro: 'Aluno não encontrado.' });
  const updated = { ...rows[ix], ...Object.fromEntries(['nome','processo','turmaId','encarregado','contacto'].filter(k => req.body[k] !== undefined).map(k => [k, clean(req.body[k])])) };
  if (required(updated, ['nome','processo','turmaId','encarregado','contacto']).length || !(await store.read('turmas')).some(t => t.id === updated.turmaId)) return res.status(400).json({ erro: 'Preencha todos os dados e seleccione uma turma existente.' });
  if (rows.some((a, i) => i !== ix && a.processo === updated.processo)) return res.status(409).json({ erro: 'Este número de processo já está registado.' }); rows[ix] = updated; await store.write('alunos', rows); res.json(updated);
});
app.delete('/api/alunos/:id', auth, allow('gestao'), async (req, res) => {
  const occ = await store.read('ocorrencias'); if (occ.some(o => o.alunoIds.includes(req.params.id))) return res.status(409).json({ erro: 'Este aluno tem ocorrências no histórico e não pode ser removido.' });
  const rows = await store.read('alunos'); const next = rows.filter(row => row.id !== req.params.id); if (next.length === rows.length) return res.status(404).json({ erro: 'Aluno não encontrado.' }); await store.write('alunos', next); res.json({ ok: true });
});
app.post('/api/ocorrencias', auth, allow('ocorrencias'), async (req, res) => {
  const missing = required(req.body, ['data','hora','local','tipo','gravidade','descricao','testemunhas']); if (missing.length) return res.status(400).json({ erro: `Preencha os campos obrigatórios: ${missing.join(', ')}.` });
  if (!Array.isArray(req.body.alunoIds) || !req.body.alunoIds.length) return res.status(400).json({ erro: 'Seleccione pelo menos um aluno para associar à ocorrência.' });
  const alunos = await store.read('alunos'); if (req.body.alunoIds.some(aid => !alunos.some(a => a.id === aid))) return res.status(400).json({ erro: 'A selecção contém um aluno inválido. Actualize a página e tente novamente.' });
  const row = { id: id(), data: clean(req.body.data), hora: clean(req.body.hora), local: clean(req.body.local), tipo: clean(req.body.tipo), gravidade: clean(req.body.gravidade), descricao: clean(req.body.descricao), testemunhas: clean(req.body.testemunhas), alunoIds: [...new Set(req.body.alunoIds)], criadoPor: req.session.user.id };
  const rows = await store.read('ocorrencias'); rows.push(row); await store.write('ocorrencias', rows);
  const measures = await store.read('medidas');
  for (const entry of (Array.isArray(req.body.medidas) ? req.body.medidas : [])) if (row.alunoIds.includes(entry.alunoId) && clean(entry.tipo)) measures.push({ id: id(), ocorrenciaId: row.id, alunoId: entry.alunoId, tipo: clean(entry.tipo), descricao: clean(entry.descricao), prazo: clean(entry.prazo), estado: 'Pendente', encarregadoContactado: false, notas: '' });
  await store.write('medidas', measures); res.status(201).json(row);
});
app.delete('/api/ocorrencias/:id', auth, allow('ocorrencias'), async (req, res) => {
  const rows = await store.read('ocorrencias'); const next = rows.filter(row => row.id !== req.params.id);
  if (next.length === rows.length) return res.status(404).json({ erro: 'Ocorrência não encontrada.' });
  const measures = (await store.read('medidas')).filter(row => row.ocorrenciaId !== req.params.id);
  await store.write('medidas', measures); await store.write('ocorrencias', next); res.json({ ok: true });
});
app.put('/api/medidas/:id', auth, allow('medidas'), async (req, res) => {
  const rows = await store.read('medidas'); const ix = rows.findIndex(row => row.id === req.params.id); if (ix < 0) return res.status(404).json({ erro: 'Medida não encontrada.' });
  const allowedStates = ['Pendente','Em acompanhamento','Cumprida']; if (req.body.estado && !allowedStates.includes(req.body.estado)) return res.status(400).json({ erro: 'Seleccione um dos estados disponíveis.' });
  rows[ix] = { ...rows[ix], estado: req.body.estado || rows[ix].estado, encarregadoContactado: req.body.encarregadoContactado === undefined ? rows[ix].encarregadoContactado : !!req.body.encarregadoContactado, notas: req.body.notas === undefined ? rows[ix].notas : clean(req.body.notas) }; await store.write('medidas', rows); res.json(rows[ix]);
});
app.post('/api/medidas', auth, allow('medidas'), async (req, res) => {
  const missing = required(req.body, ['ocorrenciaId','alunoId','tipo','descricao','prazo']); if (missing.length) return res.status(400).json({ erro: `Preencha os campos: ${missing.join(', ')}.` });
  const occ = await store.read('ocorrencias'); if (!occ.some(o => o.id === req.body.ocorrenciaId && o.alunoIds.includes(req.body.alunoId))) return res.status(400).json({ erro: 'Seleccione um aluno associado à ocorrência.' });
  const rows = await store.read('medidas'); const row = { id: id(), ...Object.fromEntries(['ocorrenciaId','alunoId','tipo','descricao','prazo'].map(k => [k, clean(req.body[k])])), estado: 'Pendente', encarregadoContactado: false, notas: '' }; rows.push(row); await store.write('medidas', rows); res.status(201).json(row);
});
app.post('/api/utilizadores', auth, allow('utilizadores'), async (req, res) => {
  const missing = required(req.body, ['nome','email','perfil','password']); if (missing.length) return res.status(400).json({ erro: `Preencha os campos: ${missing.join(', ')}.` });
  if (!roles[req.body.perfil]) return res.status(400).json({ erro: 'Seleccione um perfil válido.' }); const rows = await store.read('utilizadores');
  if (String(req.body.password).length < 8) return res.status(400).json({ erro: 'A palavra-passe deve ter pelo menos 8 caracteres.' });
  if (req.body.perfil === 'Coordenador de Turno' && !['Manhã','Tarde','Noite'].includes(req.body.turno)) return res.status(400).json({ erro: 'Seleccione o turno responsável do coordenador.' });
  if (rows.some(u => u.email.toLowerCase() === clean(req.body.email).toLowerCase())) return res.status(409).json({ erro: 'Este email já está associado a um utilizador.' });
  const row = { id: id(), nome: clean(req.body.nome), email: clean(req.body.email), perfil: req.body.perfil, turno: clean(req.body.turno), ativo: true, passwordHash: await bcrypt.hash(req.body.password, 10) }; rows.push(row); await store.write('utilizadores', rows); res.status(201).json(safeUser(row));
});
app.put('/api/utilizadores/:id', auth, allow('utilizadores'), async (req, res) => {
  const rows = await store.read('utilizadores'); const ix = rows.findIndex(user => user.id === req.params.id);
  if (ix < 0) return res.status(404).json({ erro: 'Utilizador não encontrado.' });
  const user = rows[ix];
  for (const key of ['nome', 'email', 'perfil', 'turno']) if (req.body[key] !== undefined) user[key] = clean(req.body[key]);
  if (!roles[user.perfil]) return res.status(400).json({ erro: 'Seleccione um perfil válido.' });
  if (required(user, ['nome','email']).length || (user.perfil === 'Coordenador de Turno' && !['Manhã','Tarde','Noite'].includes(user.turno))) return res.status(400).json({ erro: 'Preencha nome e email e escolha um turno para coordenadores.' });
  if (rows.some((other, index) => index !== ix && other.email.toLowerCase() === user.email.toLowerCase())) return res.status(409).json({ erro: 'Este email já está associado a outro utilizador.' });
  rows[ix] = user; await store.write('utilizadores', rows); res.json(safeUser(user));
});
app.patch('/api/utilizadores/:id', auth, allow('utilizadores'), async (req, res) => {
  if (req.params.id === req.session.user.id && req.body.ativo === false) return res.status(409).json({ erro: 'Não pode desactivar a sua própria conta.' });
  const rows = await store.read('utilizadores'); const user = rows.find(item => item.id === req.params.id);
  if (!user) return res.status(404).json({ erro: 'Utilizador não encontrado.' });
  user.ativo = req.body.ativo === undefined ? user.ativo !== false : !!req.body.ativo;
  await store.write('utilizadores', rows); res.json(safeUser(user));
});
app.delete('/api/utilizadores/:id', auth, allow('utilizadores'), async (req, res) => {
  if (req.params.id === req.session.user.id) return res.status(409).json({ erro: 'Não pode remover a sua própria conta.' }); const rows = await store.read('utilizadores'); const next = rows.filter(u => u.id !== req.params.id); if (next.length === rows.length) return res.status(404).json({ erro: 'Utilizador não encontrado.' }); await store.write('utilizadores', next); res.json({ ok: true });
});

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
store.init().then(ensureUsers).then(() => app.listen(PORT, () => console.log(`Caderneta Digital disponível em http://localhost:${PORT}`))).catch(error => { console.error('Não foi possível preparar os dados:', error); process.exit(1); });
