# Caderneta Digital do Coordenador

Aplicação web para gestão escolar e acompanhamento disciplinar numa instituição de ensino técnico-profissional. A interface é responsiva, em português, e organiza os acessos por perfil.

## Executar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm start
```

Abra [http://localhost:3000](http://localhost:3000). Para desenvolvimento, `npm run dev` inicia o mesmo servidor.

## Contas de demonstração

| Perfil | Email | Palavra-passe |
| --- | --- | --- |
| Administrador | `admin@escola.ao` | `admin123` |
| Coordenador de Turno | `coordenador@escola.ao` | `coord123` |
| Direcção | `direccao@escola.ao` | `dir123` |

As contas e todos os registos de exemplo são fictícios. Altere as palavras-passe e `SESSION_SECRET` antes de qualquer utilização real.

## Perfis

- **Administrador:** gestão de turmas, alunos e contas de utilizador.
- **Coordenador de Turno:** gestão de turmas e alunos, registo de ocorrências com vários alunos, aplicação e acompanhamento de medidas e consulta do histórico individual.
- **Direcção:** painel agregado por turma, turno e estado das medidas, em modo de consulta.

Os utilizadores podem actualizar o próprio nome e palavra-passe em **O Meu Perfil**. O Administrador pode editar, activar/desactivar e remover contas; os coordenadores podem ser associados ao turno responsável. Os menus `⋮` das tabelas abrem acções contextuais para consultar detalhes, editar registos e acompanhar medidas.

## Arquitectura e dados

- `server.js` — aplicação Express, autenticação por sessão, controlo de permissões e API.
- `src/storage.js` — leitura e gravação atómica dos documentos JSON.
- `public/` — interface estática, folhas de estilo e lógica do cliente.
- `data/` — criada automaticamente na primeira execução, com `utilizadores.json`, `turmas.json`, `alunos.json`, `ocorrencias.json` e `medidas.json`.

As palavras-passe são guardadas com hash bcrypt. Os restantes dados são guardados localmente em JSON; faça cópias de segurança regulares da pasta `data/`. O armazenamento em ficheiros é adequado para uma instalação local pequena, não oferece escrita concorrente segura para várias instâncias e não substitui uma base de dados para produção multiutilizador.

Ao ler os ficheiros, `src/storage.js` migra automaticamente registos antigos para o esquema actual, preenchendo campos ausentes e normalizando listas inválidas. JSON malformado é preservado numa cópia `.corrupt-*.bak` antes de ser substituído por dados iniciais seguros.

Em ambientes serverless como a Vercel, o armazenamento local do projecto não é persistente. O módulo usa `/tmp/caderneta-data` nesse ambiente, que é temporário e pode ser apagado ou não ser partilhado entre instâncias. Configure `DATA_DIR` para um volume persistente compatível ou adopte um serviço de armazenamento durável antes do deploy. `SESSION_SECRET` e `PORT` também podem ser definidos por variáveis de ambiente.

## Privacidade

O conjunto inicial contém exclusivamente dados inventados. Ao inserir dados reais, a instituição deve definir as medidas de segurança, acesso, retenção e tratamento compatíveis com a legislação de protecção de dados aplicável. Esta demonstração não recolhe telemetria nem envia dados escolares para serviços externos; os tipos de letra externos são decorativos e podem ser removidos para um ambiente sem ligação à internet.
