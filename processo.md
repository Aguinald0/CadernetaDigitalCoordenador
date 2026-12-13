# processo.md — Acordo de trabalho do grupo

> **Projecto:** Caderneta Digital do Coordenador de Turno
> **Grupo:** G15 · **Turma:** M3 · **ES I · ISPTEC · 2026/2027**
> **Repositório:** <https://github.com/Aguinald0/CadernetaDigitalCoordenador> · 

Este ficheiro é o acordo de trabalho do grupo. Os dois membros seguem-no e ele só muda através de pedido de integração (PR) revisto pelo colega.

---

## 0. Registo da execução (o que realmente aconteceu)

Esta secção descreve o percurso do grupo tal como foi, incluindo o que correu mal.

| Período | O que aconteceu |
|---|---|
| 24/11 a 10/12 (Sprints 1 a 4) | **Não houve sprints registadas.** Não existem planeamentos, reuniões diárias, revisões, retrospectivas, etiquetas `sprint-N` nem medidas de fluxo destas sprints. O repositório foi criado e o `processo.md` base foi enviado no início de Dezembro (data exacta no histórico de commits), mas ainda sem quadro, issues ou eventos Scrum. |
| 10/12 (dia 1 da Sprint 5) | Sem eventos registados. |
| 11/12 (dia 2 da Sprint 5) | Quadro criado e configurado; lista do produto reduzida a 14 issues, todas atribuídas à Sprint 5; planeamento da Sprint 5 registado em PR; primeira reunião diária registada. |
| 12/12 e 13/12 | `<preencher com o que de facto aconteceu: módulos concluídos, impedimentos, PRs>` |

**Limitações e decisões tomadas por causa do atraso**
- **Uma única sprint real.** Só a Sprint 5 (10 a 13/12) tem processo registado. Não foram criados registos retroactivos para as Sprints 1 a 4.
- **Campo Iteration do quadro:** o GitHub só nos permitiu criar duas iterações. Usámos a **Sprint 5** e atribuímos-lhe todas as issues.
- **Lista do produto reduzida:** a lista inicial de 30 issues foi cortada para 14, só com o produto mínimo e a documentação obrigatória.
- **Fora do âmbito desta entrega:** encarregados de educação, contactos, reuniões, notificações e lembretes, relatórios e indicadores, e publicação online.

---

## 1. Valores do grupo (Actividade 1)

Fonte: Manifesto Ágil (agilemanifesto.org).

| Valor | Decisão concreta do grupo | O que continua a ter valor (lado direito) |
|---|---|---|
| **Indivíduos e interacções** mais do que processos e ferramentas | Reunião diária escrita e dúvidas ao coordenador pelo WhatsApp, em vez de esperar pela revisão da sprint. | Processos e ferramentas: usamos Git, GitHub Projects e este ficheiro. |
| **Software funcional** mais do que documentação abrangente | Na Sprint 5 priorizámos os cinco módulos do produto mínimo a funcionar e documentámos só o essencial. | Documentação: README, requisitos, casos de uso e relatório de testes continuam obrigatórios. |
| **Colaboração com o cliente** mais do que negociação de contratos | Enviar o protótipo e a demonstração ao coordenador de turno e registar o retorno (ou, se não houver, o PO representa-o). | Contratos: o enunciado e o produto mínimo obrigatório são o nosso «contrato» e são cumpridos. |
| **Responder à mudança** mais do que seguir um plano | Ao perceber que só havia uma sprint, cortámos a lista de 30 issues para 14 e adiámos os extras. | Plano: mantemos o Objectivo do Produto, o Objectivo da Sprint e as datas fixas. |

**Porque «mais do que» não significa «em vez de».**
O Manifesto diz que os itens do lado direito têm valor, mas que os do lado esquerdo têm mais. No nosso caso, continuámos a escrever documentação (este ficheiro, o README, os requisitos), mas apenas o necessário. Da mesma forma, mudámos o plano (cortámos a lista do produto) sem abandonar o planeamento: a Sprint 5 continua a ter Objectivo, issues escolhidas e datas.

---

## 2. Equipa (Actividade 2)

Fonte: The Scrum Guide 2020, secção «Scrum Team».

| Membro | Responsabilidade (accountability) | Tarefas concretas no projecto |
|---|---|---|
| `<Nome do Membro A>` (@Aguinald0) | **Product Owner** e Developer | Mantém a lista do produto ordenada; escreve e refina as histórias de utilizador; fala com o coordenador (ou representa-o); aceita ou rejeita itens face aos critérios de aceitação. |
| `<Nome do Membro B>` (@`<utilizador>`) | **Scrum Master** e Developer | Garante que os eventos acontecem e ficam registados no próprio dia; ajuda a remover impedimentos; vigia o WIP e as medidas de fluxo; cuida do `processo.md`. |

Os dois membros são também **Developers**: criam o incremento (análise, modelação, código, testes e documentação), trabalham num ramo por issue e revêem os PRs um do outro.

**Responsabilidades e não papéis.**
O Scrum Guide 2020 usa o termo *accountabilities* (responsabilidades) em vez de «papéis». Isto sublinha que cada pessoa responde por um resultado (maximizar o valor do produto, garantir que o Scrum é compreendido e aplicado, criar o incremento) e não ocupa um cargo hierárquico. A Equipa Scrum é uma única unidade, sem sub-equipas, e a mesma pessoa pode assumir mais do que uma responsabilidade, como acontece no nosso grupo de dois.

---

## 3. Eventos (Actividade 3)

As durações máximas são as do Guia para uma sprint de **um mês**.

Cada sprint do enunciado dura **4 dias reais** (2 semanas simuladas), por isso os eventos são leves. A Sprint 5 decorre de 10 a 13/12/2026.

| Evento | Propósito | Quem participa | Máximo no Guia (sprint de 1 mês) | Duração escolhida | O que sai do evento |
|---|---|---|---|---|---|
| **Sprint** | Contentor dos restantes eventos; ciclo fixo para criar valor | Equipa Scrum | 1 mês ou menos | 4 dias reais | Incremento utilizável |
| **Planeamento da sprint** | Definir porquê (Objectivo), o quê (issues) e como (plano) | Os dois membros | 8 h | 30 min | Objectivo da Sprint e Lista da Sprint em `sprints/sprint-5.md` |
| **Reunião diária** | Inspeccionar o progresso para o Objectivo e adaptar o plano | Os dois membros | 15 min | Escrita: o que fiz, o que vou fazer, impedimentos | Plano do dia e impedimentos registados |
| **Revisão da sprint** | Inspeccionar o resultado e recolher retorno do cliente | Equipa Scrum + coordenador (ou PO a representá-lo) | 4 h | 20 min no último dia, com demonstração | Retorno registado; lista do produto ajustada |
| **Retrospectiva** | Planear melhorias de qualidade e eficácia | Os dois membros | 3 h | 15 min, na mesma sessão da revisão | Pelo menos uma melhoria concreta e actualização do «Desafio a vigiar» |

**Justificação das durações e adaptações.**
Uma sprint de 4 dias corresponde a cerca de um quinto de um mês de trabalho, por isso reduzimos proporcionalmente as durações do Guia. A reunião diária é escrita porque as «semanas» são simuladas e o grupo tem só dois membros. A revisão e a retrospectiva fazem-se na mesma sessão, mas cada uma cumpre o seu propósito. **Desvio em relação ao plano:** o planeamento da Sprint 5 foi registado no dia 2 (11/12) e não no dia 1, por causa do arranque tardio. Todos os eventos são registados no próprio dia, através de PR.

---

## 4. Objectivo do Produto e Definição de Pronto (Actividade 4)

### Objectivo do Produto
> Permitir que o coordenador de turno de uma escola técnica registe, acompanhe e consulte num só lugar as ocorrências disciplinares dos alunos e as medidas aplicadas, com acesso por perfil e utilizável no computador .

### Objectivo da Sprint
O enunciado pede o Objectivo da Sprint 1. Como o grupo **não teve Sprint 1 registada**, apresenta-se o Objectivo da **Sprint 5**, a única sprint real:
> Entregar o produto mínimo da Caderneta Digital a funcionar localmente (autenticação com perfis, turmas e alunos, ocorrências com vários alunos, medidas e histórico), com documentação, relatório e evidências do processo, até 13/12 às 23h59.

### Definição de Pronto
Um item só está **Pronto** quando:
- [ ] o código está num PR revisto por outro membro e integrado na `main`;
- [ ] os critérios de aceitação da issue estão cumpridos;
- [ ] funciona localmente seguindo o README e foi experimentado no computador e no telemóvel;
- [ ] cumpre os mínimos de acessibilidade (contraste, etiquetas, teclado, mensagens de erro claras);
- [ ] usa apenas dados fictícios;
- [ ] a documentação afectada foi actualizada;
- [ ] a issue está fechada (`Closes #n`) e na coluna «Feito».

**Compromissos associados.**
Cada artefacto tem um compromisso que lhe dá foco e transparência: a Lista do Produto tem o Objectivo do Produto, a Lista da Sprint tem o Objectivo da Sprint e o Incremento tem a Definição de Pronto.

**Se um item não cumpre a Definição de Pronto no fim da sprint**, não pode ser lançado nem apresentado na Revisão da Sprint como concluído. Volta à Lista do Produto para ser reavaliado.

---

## 5. Regras do quadro (Actividade 5)

GitHub Docs «Customizing the board layout».

**As três práticas do Kanban e onde aparecem no nosso quadro**

| Prática | Como aparece no quadro |
|---|---|
| Definir e visualizar o fluxo de trabalho | Colunas «Lista do produto», «A fazer», «Em curso», «Em revisão» e «Feito», e vistas «Lista do produto» e «Sprint actual». |
| Gerir activamente os itens em curso | Limite de WIP em «Em curso», acompanhamento da idade dos itens e revisão diária do quadro. |
| Melhorar o fluxo | Medidas de fluxo no fim da sprint, discutidas na retrospectiva. |

**Colunas e significado**

| Coluna | Um item está aqui quando… |
|---|---|
| Lista do produto | …foi escrito e ordenado, mas ainda não escolhido para a sprint. |
| A fazer | …foi escolhido no planeamento e ninguém começou. |
| Em curso | …alguém tem um ramo aberto e está a trabalhar nele. |
| Em revisão | …existe PR aberto à espera de revisão do colega. |
| Feito | …cumpre a Definição de Pronto e o PR foi integrado. |

**Limite de trabalho em curso (WIP) para «Em curso»:** 2 itens (1 por membro).
Como o grupo tem dois membros, o limite de 2 garante que cada um se concentra em concluir uma tarefa antes de iniciar outra, evitando dispersão e acumulação de trabalho inacabado.

**Regras adicionais:** ninguém puxa um novo item de «A fazer» sem antes verificar se há PRs do colega em «Em revisão». Há no máximo 2 itens em «Em revisão», para evitar gargalos na integração.

**Campo Iteration:** o GitHub só nos permitiu criar duas iterações. Usámos a Sprint 5 para todas as issues.

---

## 6. Desafio a vigiar (Actividade 6)

- **Benefícios relatados (2):** aumento da visibilidade e da transparência do fluxo de trabalho para toda a equipa; melhor controlo do fluxo e redução de gargalos através da limitação do trabalho em curso (WIP).
- **Desafios relatados (2):** dificuldade na transição cultural e na definição adequada dos limites de WIP iniciais; falta de disciplina na actualização contínua do quadro.
- **Desafio que esperamos enfrentar:** acumulação de tarefas na coluna «Em revisão» e atraso na actualização do quadro, agravados pelo arranque tardio e pelo prazo curto.
- **O que vamos fazer para o reduzir:** verificar o quadro diariamente antes de registar a reunião diária em `sprints/sprint-5.md` e rever qualquer PR pendente do colega antes de abrir um novo ramo.

**Revisão por retrospectiva**

| Sprint | O desafio manteve-se? | Evidência | Ajuste |
|---|---|---|---|
| 1 a 4 | Não aplicável | Sem sprints registadas (arranque tardio) | Registo transparente do atraso |
| 5 | `<preencher a 13/12>` | `<medidas de fluxo da Sprint 5>` | `<preencher na retrospectiva>` |

---

## 7. Como trabalhámos com o Kanban (Actividade 7)

Fonte: The Kanban Guide (kanbanguides.org).

O grupo trabalhou com o **Kanban**, aplicado no quadro do GitHub Projects:

- **Fluxo visível:** quadro com cinco colunas («Lista do produto», «A fazer», «Em curso», «Em revisão» e «Feito») e duas vistas.
- **Limite de WIP:** 2 itens em «Em curso» (1 por membro).
- **Gestão activa dos itens:** antes de puxar um novo item, revemos os PRs do colega que estão em «Em revisão».
- **Medidas de fluxo:** trabalho em curso (WIP), débito, idade do item mais antigo em curso e tempo de ciclo.

**Como as medidas de fluxo apoiam o trabalho**
- **Verificação diária:** olhar para a idade dos itens em curso e para o WIP.
- **Fecho do projecto:** discutir débito, tempo de ciclo e idade do item mais antigo e decidir melhorias.

---

## 8. Ferramentas

Cada ferramenta acrescentada está a funcionar, é usada pelos dois membros e tem evidência no relatório.

| Ferramenta | Para quê | Quem usa | Evidência | Justificação |
|---|---|---|---|---|
| Git e GitHub | Código, ramos, PRs, revisão | Todos | Histórico e PRs | Obrigatória |
| GitHub Projects | Quadro Kanban | Todos | Imagens do quadro | Obrigatória |
| WhatsApp | Dúvidas e demonstração ao coordenador | Todos | Capturas de ecrã | Canal indicado no enunciado |
| Mermaid (Markdown) | Diagrama de casos de uso | Todos | `docs/requisitos.md` | Versionável no repositório e renderizado pelo GitHub |
| Claude (Anthropic) | Apoio à estrutura do processo, modelos de ficheiros (`processo.md`, `sprint-N.md`, issues) e orientação passo a passo em Git/GitHub | Todos | Declaração no relatório | Obrigatória como apoio |
| Google Gemini | Apoio e resposta usada na Actividade 8 (ver secção 9) | Todos | Declaração no relatório | Obrigatória como apoio |

---

## 9. Regras de uso da IA (Actividade 8)

1. **Verificamos nas fontes oficiais** tudo o que a IA disser (Kanban Guide, GitHub Docs, Pro Git).
2. **Declaramos o uso** no relatório: ferramenta, finalidade e parte do trabalho.
3. **Cada membro explica sozinho** qualquer parte do código e do relatório; se não consegue explicar, não entra.
4. **O processo é nosso:** issues, ramos, revisões e registos das sprints são feitos pelos membros e ficam no GitHub.
5. **Código gerado por IA** passa pela mesma revisão por PR que o código escrito à mão, com testes.
6. **Nunca colocamos dados pessoais reais** em pedidos à IA (Lei n.º 22/11).

### Verificação da IA (Actividade 8)

| Campo | Resposta |
|---|---|
| Ferramenta | Google Gemini |
| Data | 11/12/2026 |
| Pergunta | «Quais são os papéis do Scrum e os seus eventos?» |
| Resposta obtida | A IA indicou três «papéis» (*Product Owner*,  e *Equipa de Desenvolvimento*) e cinco eventos (*Sprint*, *Sprint Planning*, , *Sprint Review* e *Sprint Retrospective*). |
| Diferença, omissão ou termo desactualizado | Usa o termo desactualizado **«papéis»** em vez de **«responsabilidades»** (*accountabilities*), e fala em **«Equipa de Desenvolvimento»** em vez de **«Developers»** dentro de uma única . |

## 10. Dados pessoais

Todos os dados de alunos, encarregados de educação e funcionários usados em testes, demonstração e versão publicada (se existir) são **fictícios**, em cumprimento da Lei n.º 22/11, de 17 de Junho.