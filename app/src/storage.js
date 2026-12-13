const fs = require('fs/promises');
const path = require('path');

// Em serverless, o disco local é temporário. Defina DATA_DIR para armazenamento persistente.
const dataDir = process.env.DATA_DIR || (process.env.VERCEL ? '/tmp/caderneta-data' : path.join(__dirname, '..', 'data'));
const files = ['utilizadores', 'turmas', 'alunos', 'ocorrencias', 'medidas'];
const iso = (offset = 0) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);
const seed = {
  utilizadores: [],
  turmas: [
    { id: 't1', nome: '10.ª Classe — Informática A', turno: 'Manhã', curso: 'Informática', classe: '10.ª' },
    { id: 't2', nome: '11.ª Classe — Electricidade B', turno: 'Tarde', curso: 'Electricidade', classe: '11.ª' },
    { id: 't3', nome: '12.ª Classe — Gestão C', turno: 'Manhã', curso: 'Gestão', classe: '12.ª' }
  ],
  alunos: [
    { id: 'a1', nome: 'Amélia Manuel', processo: '2024-101', turmaId: 't1', encarregado: 'Manuel António', contacto: '+244 923 000 101' },
    { id: 'a2', nome: 'Bento José', processo: '2024-102', turmaId: 't1', encarregado: 'Rosa José', contacto: '+244 923 000 102' },
    { id: 'a3', nome: 'Carolina Pedro', processo: '2024-103', turmaId: 't1', encarregado: 'Pedro Miguel', contacto: '+244 923 000 103' },
    { id: 'a4', nome: 'Dário Francisco', processo: '2023-204', turmaId: 't2', encarregado: 'Lúcia Francisco', contacto: '+244 923 000 204' },
    { id: 'a5', nome: 'Eunice Paulo', processo: '2023-205', turmaId: 't2', encarregado: 'Paulo José', contacto: '+244 923 000 205' },
    { id: 'a6', nome: 'Fábio António', processo: '2023-206', turmaId: 't2', encarregado: 'António Fábio', contacto: '+244 923 000 206' },
    { id: 'a7', nome: 'Gisela Domingos', processo: '2022-307', turmaId: 't3', encarregado: 'Domingos José', contacto: '+244 923 000 307' },
    { id: 'a8', nome: 'Hélder Mateus', processo: '2022-308', turmaId: 't3', encarregado: 'Mateus Paulo', contacto: '+244 923 000 308' }
  ],
  ocorrencias: [
    { id: 'o1', data: iso(-1), hora: '10:15', local: 'Oficina', tipo: 'Incumprimento', gravidade: 'Moderada', descricao: 'Utilização de equipamento sem autorização durante a aula prática.', testemunhas: 'Prof.ª Isabel', alunoIds: ['a2', 'a4'], criadoPor: 'u2' },
    { id: 'o2', data: iso(-3), hora: '14:20', local: 'Pátio', tipo: 'Conflito', gravidade: 'Leve', descricao: 'Desentendimento verbal entre colegas, resolvido com mediação.', testemunhas: 'Auxiliar João', alunoIds: ['a3', 'a5'], criadoPor: 'u2' },
    { id: 'o3', data: iso(-6), hora: '08:05', local: 'Sala 12', tipo: 'Atraso', gravidade: 'Leve', descricao: 'Entrada após o início da primeira aula.', testemunhas: 'Prof. Carlos', alunoIds: ['a1'], criadoPor: 'u2' }
  ],
  medidas: [
    { id: 'm1', ocorrenciaId: 'o1', alunoId: 'a2', tipo: 'Advertência escrita', descricao: 'Rever as regras de segurança da oficina com o encarregado.', prazo: iso(5), estado: 'Em acompanhamento', encarregadoContactado: true, notas: 'Encarregado informado por telefone.' },
    { id: 'm2', ocorrenciaId: 'o1', alunoId: 'a4', tipo: 'Advertência verbal', descricao: 'Reforçar o uso responsável do equipamento.', prazo: iso(3), estado: 'Pendente', encarregadoContactado: false, notas: '' },
    { id: 'm3', ocorrenciaId: 'o2', alunoId: 'a3', tipo: 'Mediação', descricao: 'Participar numa conversa de mediação.', prazo: iso(1), estado: 'Cumprida', encarregadoContactado: false, notas: 'Mediação concluída com sucesso.' },
    { id: 'm4', ocorrenciaId: 'o3', alunoId: 'a1', tipo: 'Advertência verbal', descricao: 'Rever pontualidade e horário escolar.', prazo: iso(2), estado: 'Pendente', encarregadoContactado: false, notas: '' }
  ]
};

const defaults = {
  utilizadores: { id: '', nome: 'Utilizador', email: '', perfil: 'Coordenador de Turno', turno: '', ativo: true, passwordHash: '' },
  turmas: { id: '', nome: 'Turma sem nome', turno: 'Manhã', curso: '', classe: '', ativo: true },
  alunos: { id: '', nome: 'Aluno sem nome', processo: '', turmaId: '', encarregado: '', contacto: '', ativo: true },
  ocorrencias: { id: '', data: '', hora: '', local: '', tipo: 'Outro', gravidade: 'Leve', descricao: '', testemunhas: '', alunoIds: [], criadoPor: '' },
  medidas: { id: '', ocorrenciaId: '', alunoId: '', tipo: 'Advertência verbal', descricao: '', prazo: '', estado: 'Pendente', encarregadoContactado: false, notas: '' }
};
const arrayFields = { ocorrencias: ['alunoIds'] };
const textFields = {
  utilizadores: ['id', 'nome', 'email', 'perfil', 'turno', 'passwordHash'],
  turmas: ['id', 'nome', 'turno', 'curso', 'classe'],
  alunos: ['id', 'nome', 'processo', 'turmaId', 'encarregado', 'contacto'],
  ocorrencias: ['id', 'data', 'hora', 'local', 'tipo', 'gravidade', 'descricao', 'testemunhas', 'criadoPor'],
  medidas: ['id', 'ocorrenciaId', 'alunoId', 'tipo', 'descricao', 'prazo', 'estado', 'notas']
};
function normalize(name, value) {
  const rows = Array.isArray(value) ? value : [];
  return rows.filter(row => row && typeof row === 'object' && !Array.isArray(row)).map((row, index) => {
    const result = { ...defaults[name] };
    for (const key of Object.keys(defaults[name])) if (row[key] !== undefined) result[key] = row[key];
    if (!result.id) result.id = `legacy-${name}-${index + 1}`;
    for (const key of textFields[name]) if (typeof result[key] !== 'string') result[key] = defaults[name][key] || '';
    for (const key of arrayFields[name] || []) if (!Array.isArray(result[key])) result[key] = [];
    if (name === 'medidas' && !['Pendente', 'Em acompanhamento', 'Cumprida'].includes(result.estado)) result.estado = 'Pendente';
    if (name === 'medidas') result.encarregadoContactado = result.encarregadoContactado === true;
    if (name === 'utilizadores' || name === 'turmas' || name === 'alunos') result.ativo = result.ativo !== false;
    return result;
  });
}
async function saveFile(name, value) {
  const target = path.join(dataDir, `${name}.json`);
  const temp = `${target}.${process.pid}.tmp`;
  await fs.writeFile(temp, JSON.stringify(value, null, 2), 'utf8');
  await fs.rename(temp, target);
}

async function init() {
  await fs.mkdir(dataDir, { recursive: true });
  for (const name of files) {
    const target = path.join(dataDir, `${name}.json`);
    try { await fs.access(target); }
    catch { await fs.writeFile(target, JSON.stringify(seed[name], null, 2), 'utf8'); }
  }
}
async function read(name) {
  if (!files.includes(name)) throw new Error('Ficheiro de dados inválido.');
  await init();
  const target = path.join(dataDir, `${name}.json`);
  let raw;
  try { raw = JSON.parse(await fs.readFile(target, 'utf8')); }
  catch (error) {
    if (error.code !== 'ENOENT' && error instanceof SyntaxError) {
      const backup = `${target}.corrupt-${Date.now()}.bak`;
      await fs.copyFile(target, backup).catch(() => {});
    }
    raw = seed[name];
  }
  const rows = normalize(name, raw);
  if (!Array.isArray(raw) || JSON.stringify(rows) !== JSON.stringify(raw)) await saveFile(name, rows);
  return rows;
}
async function write(name, value) {
  if (!files.includes(name)) throw new Error('Ficheiro de dados inválido.');
  await init();
  await saveFile(name, normalize(name, value));
}
module.exports = { dataDir, init, read, write };
