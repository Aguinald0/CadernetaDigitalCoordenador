\# Documento de Requisitos e Casos de Uso — Caderneta Digital do Coordenador



> \*\*Projecto:\*\* Caderneta Digital do Coordenador de Turno  

> \*\*Grupo:G7\*\* G7 · \*\*Turma:\*\* M3 · \*\*ISPTEC · 2026/2027\*\*  

> \*\*Base de Dados:\*\* PostgreSQL (dados 100% fictícios em cumprimento da Lei n.º 22/11)



\---



\## 1. Actores e Perfis de Utilizador



Com base nos pedidos do coordenador de turno e nos cenários de utilização, definem-se três perfis de acesso autenticado:



\* \*\*Administrador (Actor Primário):\*\* Gere utilizadores, permissões, turnos, cursos, classes e turmas.

\* \*\*Coordenador de Turno (Actor Primário):\*\* Consulta turmas e alunos, regista ocorrências disciplinares (associando múltiplos alunos, intervenientes e testemunhas), aplica e acompanha medidas disciplinares, regista contactos com encarregados e consulta o histórico individual dos alunos.

\* \*\*Direcção / Consulta (Actor Secundário):\*\* Perfil de leitura para consultar relatórios, indicadores e resumos de ocorrências por turma.



\*(Nota: Alunos, Professores, Funcionários e Encarregados de Educação são entidades/registos geridos no sistema e não utilizadores com sessão iniciada no MVP).\*



\---



\## 2. Requisitos Funcionais (Priorizados)



\### Produto Mínimo Obrigatório (MVP — Sprint 5)

\* \*\*RF01 (Autenticação e Perfis):\*\* O sistema deve autenticar utilizadores por e-mail/utilizador e palavra-passe, restringindo o acesso às funcionalidades consoante o perfil (Administrador, Coordenador de Turno, Direcção).

\* \*\*RF02 (Gestão de Turmas e Alunos):\*\* O sistema deve permitir criar, listar, editar e consultar turmas (turno, curso, classe) e alunos (com dados fictícios).

\* \*\*RF03 (Registo de Ocorrências Multi-Aluno):\*\* O sistema deve permitir registar uma ocorrência escolar com data, hora, local, descrição detalhada, testemunhas/intervenientes e associar \*\*um ou mais alunos\*\* (mesmo de turmas diferentes) à mesma ocorrência.

\* \*\*RF04 (Registo e Acompanhamento de Medidas):\*\* O sistema deve permitir registar medidas disciplinares aplicadas a cada aluno envolvido numa ocorrência e actualizar o estado do seu cumprimento (\*Pendente\*, \*Em acompanhamento\*, \*Cumprida\*).

\* \*\*RF05 (Histórico Individual do Aluno):\*\* O sistema deve permitir pesquisar um aluno e consultar o seu histórico completo (dados da turma, ocorrências em que esteve envolvido e medidas aplicadas/cumpridas).



\### Backlog Pós-MVP (Ordenado por Prioridade)

\* \*\*RF06 (Encarregados de Educação e Contactos — Prioridade 6):\*\* Registar encarregados de educação associados aos alunos e registar o histórico de contactos efectuados pelo coordenador.

\* \*\*RF07 (Reuniões e Relatórios por Turma — Prioridade 7):\*\* Agendar reuniões de acompanhamento e gerar resumos/indicadores de ocorrências por turma para a direcção.



\### Pedidos Rejeitados/Adiados (com Justificação)

\* \*\*RF08 (Notificações e Lembretes Automáticos por SMS/E-mail):\*\* Adiado/rejeitado para esta versão devido ao prazo reduzido de desenvolvimento e à necessidade de serviços externos pagos de envio de SMS/SMTP, sendo substituído por alertas visuais de medidas pendentes no painel do coordenador.



\---



\## 3. Requisitos Não Funcionais (RNF)



\* \*\*RNF01 (Usabilidade — Heurísticas de Nielsen):\*\* Interface clara com feedback imediato das acções, prevenção de erros e mensagens de erro explicativas que indiquem como corrigir os dados introduzidos.

\* \*\*RNF02 (Acessibilidade — WCAG 2.2):\*\* Contraste adequado entre texto e fundo, etiquetas (`<label>`) explícitas em todos os campos de formulário, texto alternativo em elementos visuais e navegação funcional apenas por teclado.

\* \*\*RNF03 (Responsividade):\*\* Interface web responsiva adaptada a ecrãs de computador (\*desktop\*) e telemóvel (\*mobile\*).

\* \*\*RNF04 (Segurança e Protecção de Dados — Lei n.º 22/11):\*\* Palavras-passe encriptadas na base de dados PostgreSQL, controlo de permissões por perfil e utilização exclusiva de dados fictícios.

\* \*\*RNF05 (Execução Local e Persistência):\*\* A aplicação deve executar localmente a partir do repositório seguindo as instruções do `README.md` e persistir os dados em PostgreSQL.



\---



\## 4. Diagrama de Casos de Uso (UML)



O diagrama abaixo representa os actores do sistema e os casos de uso previstos, destacando as relações obrigatórias (`«include»`) para associar alunos às ocorrências e definir medidas, bem como a extensão opcional (`«extend»`) para o acompanhamento do estado das medidas aplicadas.



!\[Diagrama de Casos de Uso UML da Caderneta Digital do Coordenador](/docs/img/diagrama-casos-uso.png)

