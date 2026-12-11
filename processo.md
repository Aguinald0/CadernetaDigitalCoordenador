# processo.md — Acordo de trabalho do grupo

> **Projecto:** Caderneta Digital do Coordenador de Turno
> **Grupo:** G7 **Turma:** M3 · **EINF · ISPTEC · 2026/2027**
> **Repositório:** <https://github.com/Aguinald0/CadernetaDigitalCoordenador.git> · **Quadro:** <link>

Este ficheiro é o acordo de trabalho do grupo. Todos os membros o seguem durante o projecto e ele só muda através de pedido de integração (PR) revisto por outro membro.

> ⚠️ **Como usar este modelo:** os textos em *itálico* ou entre `<...>` são propostas ou campos a preencher. Adaptem-nos à realidade do grupo e verifiquem tudo nas fontes oficiais antes de assumirem como vosso.

---

## 1. Valores do grupo (Actividade 1)

Fonte: Manifesto Ágil (agilemanifesto.org).

| Valor | Decisão concreta do grupo | O que continua a ter valor (lado direito) |
|---|---|---|
| **Indivíduos e interacções** mais do que processos e ferramentas | *Reunião diária escrita todos os dias e dúvidas ao coordenador via WhatsApp, em vez de esperar pela revisão da sprint.* | Processos e ferramentas: usamos Git, GitHub Projects e este ficheiro. |
| **Software funcional** mais do que documentação abrangente | *No fim de cada sprint existe uma versão a funcionar e demonstrada; a documentação cresce com o produto.* | Documentação: README, requisitos, casos de uso e relatório de testes continuam obrigatórios. |
| **Colaboração com o cliente** mais do que negociação de contratos | *Mostrar o protótipo e a demo ao coordenador antes de fechar os requisitos.* | Contratos: o enunciado e o produto mínimo obrigatório são o nosso "contrato" e são cumpridos. |
| **Responder à mudança** mais do que seguir um plano | *A lista do produto é reordenada em cada planeamento conforme o retorno recebido.* | Plano: temos Objectivo do Produto, Objectivo da Sprint e datas fixas. |

**Porque «mais do que» não significa «em vez de».**
*<Parágrafo a escrever pelo grupo, usando um dos exemplos acima: o Manifesto diz que os itens da direita têm valor, mas que os da esquerda têm mais. Por exemplo, continuamos a escrever documentação, mas só o necessário e depois de ouvir o coordenador.>*

---

## 2. Equipa (Actividade 2)

Fonte: The Scrum Guide 2020, secção «Scrum Team».

| Membro | Responsabilidade (accountability) | Tarefas concretas no projecto |
|---|---|---|
| `<Nome 1>` | **Product Owner** | Mantém a lista do produto ordenada; escreve/refina as histórias; fala com o coordenador (ou o representa); aceita ou rejeita itens face aos critérios de aceitação. |
| `<Nome 2>` | **Scrum Master** | Garante que os eventos acontecem e ficam registados no próprio dia; ajuda a remover impedimentos; vigia o WIP e as medidas de fluxo; cuida do `processo.md`. |
| `<Nome 3..N>` | **Developers** | Criam o incremento: análise, modelação, código, testes e documentação; trabalham num ramo por issue; revêem os PRs dos colegas. |

> Todos os membros são Developers, incluindo o PO e o Scrum Master: cada um tem, por sprint, pelo menos uma contribuição relevante e uma revisão de código.

**Responsabilidades e não papéis.**
*<Parágrafo a escrever: o Guia 2020 fala em accountabilities, e não em papéis/cargos. Isso sublinha que a responsabilidade é pelo resultado, não um título hierárquico; a Equipa Scrum é uma só unidade, sem sub-equipas, e uma pessoa pode ter mais do que uma responsabilidade. Confirmem a redacção exacta no Guia.>*

---

## 3. Eventos (Actividade 3)

Fonte: The Scrum Guide 2020, secção «Scrum Events». As durações máximas são as do Guia para uma sprint de **um mês**.

Contexto: cada sprint do grupo dura **4 dias reais** (2 semanas simuladas), por isso os eventos são leves.

| Evento | Propósito | Quem participa | Máximo no Guia (sprint de 1 mês) | Duração escolhida | O que sai do evento |
|---|---|---|---|---|---|
| **Sprint** | Contentor dos restantes eventos; ciclo fixo para criar valor | Equipa Scrum | 1 mês ou menos | 4 dias reais | Incremento utilizável |
| **Planeamento da sprint** | Definir porquê (Objectivo), o quê (issues) e como (plano) | Toda a equipa | 8 h | *30 min no dia 1* | Objectivo da Sprint e Lista da Sprint em `sprints/sprint-N.md` |
| **Reunião diária** | Inspeccionar o progresso para o Objectivo e adaptar o plano | Developers (SM e PO se estiverem a trabalhar nos itens) | 15 min | *Escrita: 3 linhas por membro, todos os dias* | Plano do dia e impedimentos registados |
| **Revisão da sprint** | Inspeccionar o resultado e recolher retorno do cliente | Equipa Scrum + coordenador (ou PO a representá-lo) | 4 h | *20 min no último dia, com demo* | Retorno registado; lista do produto ajustada |
| **Retrospectiva** | Planear melhorias de qualidade e eficácia | Equipa Scrum | 3 h | *15 min, na mesma sessão da revisão* | Pelo menos 1 melhoria concreta e actualização do «Desafio a vigiar» |

**Justificação das durações e adaptações.**
*<Texto do grupo: proporção face ao Guia (4 dias vs. cerca de 20 dias úteis de um mês), reunião diária escrita porque as semanas são simuladas, revisão e retrospectiva juntas mas cada uma cumprindo o seu propósito, registo no próprio dia via PR.>*

---

## 4. Objectivo do Produto e Definição de Pronto (Actividade 4)

Fonte: The Scrum Guide 2020, secção «Scrum Artifacts».

### Objectivo do Produto *(proposta)*
> Permitir que o coordenador de turno de uma escola técnica registe, acompanhe e consulte num só lugar as ocorrências disciplinares dos alunos e as medidas aplicadas, com acesso por perfil e utilizável no computador e no telemóvel.

### Objectivo da Sprint 1 *(proposta; ajustar à realidade)*
> Pôr o processo a funcionar: repositório, quadro Kanban, `processo.md`, requisitos e histórias de utilizador em issues, de modo que a Sprint 2 arranque com uma lista do produto ordenada.

### Definição de Pronto *(proposta)*
Um item só está **Pronto** quando:
- [ ] o código está num PR revisto por outro membro e integrado na `main`;
- [ ] os critérios de aceitação da issue estão cumpridos;
- [ ] funciona localmente seguindo o README e foi experimentado no computador e no telemóvel;
- [ ] cumpre os mínimos de acessibilidade (contraste, etiquetas, teclado, mensagens de erro claras);
- [ ] usa apenas dados fictícios;
- [ ] a documentação afectada foi actualizada;
- [ ] a issue está fechada (`Closes #n`) e na coluna «Feito».

**Compromissos associados.**
*<Texto do grupo, com base no Guia: cada artefacto tem um compromisso que lhe dá foco e transparência: Lista do Produto → Objectivo do Produto; Lista da Sprint → Objectivo da Sprint; Incremento → Definição de Pronto.>*

**E se um item não cumpre a Definição de Pronto no fim da sprint?**
*<Confirmar no Guia: o item não pode ser lançado nem apresentado na Revisão da Sprint como feito; volta à Lista do Produto para ser reavaliado e reordenado.>*

---

## 5. Regras do quadro (Actividade 5)

Fonte: The Kanban Guide (kanbanguides.org); GitHub Docs «Customizing the board layout».

**As três práticas do Kanban e onde aparecem no nosso quadro**

| Prática | Como aparece no quadro |
|---|---|
| Definir e visualizar o fluxo de trabalho | Colunas do quadro («Lista do produto», «A fazer», «Em curso», «Em revisão», «Feito») e vistas «Lista do produto» e «Sprint actual». |
| Gerir activamente os itens em curso | Limite de WIP em «Em curso», acompanhamento da idade dos itens, revisão diária do quadro. |
| Melhorar o fluxo | Medidas de fluxo no fim de cada sprint, discutidas na retrospectiva. |

**Colunas e significado**

| Coluna | Um item está aqui quando… |
|---|---|
| Lista do produto | …foi escrito e ordenado, mas ainda não escolhido para a sprint. |
| A fazer | …foi escolhido no planeamento e ninguém começou. |
| Em curso | …alguém tem um ramo aberto e está a trabalhar nele. |
| Em revisão | …existe PR aberto à espera de revisão de um colega. |
| Feito | …cumpre a Definição de Pronto e o PR foi integrado. |

**Limite de trabalho em curso (WIP) para «Em curso»:** `2` itens (1 por membro).
*Justificação: Como o grupo é composto por dois membros, o limite de 2 itens garante que cada membro se foca em concluir uma única tarefa antes de iniciar outra, evitando dispersão de esforço e acumulação de trabalho inacabado.*

**Regras adicionais:** Ninguém puxa um novo item de «A fazer» sem antes verificar se há PRs em «Em revisão» do colega. O limite de 2 itens aplica-se à coluna «Em curso», mantendo também no máximo 2 itens acumulados em «Em revisão» para evitar gargalos na integração.

> 📷 *Inserir imagem do quadro no relatório.*

---

## 6. Desafio a vigiar (Actividade 6)

Fonte: Ahmad, Markkula e Oivo (2013), *Kanban in software development: A systematic literature review*, SEAA.

- **Benefícios relatados (2):** Aumento da visibilidade e transparência do fluxo de trabalho para toda a equipa; melhor controlo do fluxo e redução de gargalos através da limitação do trabalho em curso (WIP).
- **Desafios relatados (2):** Dificuldade na transição cultural e na definição adequada dos limites de WIP iniciais; falta de disciplina na actualização contínua do quadro e risco de acumulação de tarefas na fase final quando o prazo é curto.
- **Desafio que esperamos enfrentar:** Acumulação de tarefas na coluna «Em revisão» e atraso na actualização do quadro devido ao arranque tardio do projecto (na Sprint 5).
- **O que vamos fazer para o reduzir:** Verificar o quadro diariamente antes do registo da reunião diária no `sprints/sprint-5.md` e obrigar à revisão de qualquer PR pendente do colega antes de abrir um novo ramo.

**Revisão por retrospectiva**

| Sprint | O desafio manteve-se? | Evidência (medidas de fluxo/observação) | Ajuste |
|---|---|---|---|
| 1 | N/A | Arrancámos o projecto na Sprint 5 (11/12/2026) | Registo transparente do arranque tardio |
| 2 | N/A | Arrancámos o projecto na Sprint 5 (11/12/2026) | Registo transparente do arranque tardio |
| 3 | N/A | Arrancámos o projecto na Sprint 5 (11/12/2026) | Registo transparente do arranque tardio |
| 4 | N/A | Arrancámos o projecto na Sprint 5 (11/12/2026) | Registo transparente do arranque tardio |
| 5 | *(Preencher no dia 13/12)* | *(Preencher com métricas da Sprint 5)* | *(Preencher na retrospectiva)* |

---

## 7. Como combinamos o Scrum e o Kanban (Actividade 7)

Fontes: The Scrum Guide 2020; The Kanban Guide; The Kanban Guide for Scrum Teams (scrum.org).

**Comparação**

| Aspecto | Scrum | Kanban |
|---|---|---|
| Ritmo das entregas | Ciclos fixos (*Sprints*) com incremento potencialmente utilizável no fim de cada ciclo. | Fluxo contínuo, sem iterações ou datas de entrega prescritas. |
| Responsabilidades | Três responsabilidades definidas: *Product Owner*, *Scrum Master* e *Developers*. | Não prescreve papéis ou responsabilidades específicas. |
| Mudanças a meio do ciclo | Evitam-se mudanças que comprometam o Objectivo da Sprint. | Mudanças permitidas a qualquer momento, desde que haja capacidade dentro do limite de WIP. |
| Medidas usadas | Velocidade e cumprimento do Objectivo da Sprint. | Trabalho em curso (WIP), Débito (*Throughput*), Idade do item em curso e Tempo de ciclo (*Cycle Time*). |

**O que vem de cada um**
- **Do Scrum:** sprints, as três responsabilidades, os cinco eventos, os três artefactos e compromissos.
- **Do Kanban:** quadro com fluxo visível, limite de WIP, gestão activa dos itens e medidas de fluxo.

**Como as medidas de fluxo apoiam os eventos**
- **Reunião diária:** olhar para a idade dos itens em curso e para o WIP.
- **Retrospectiva:** discutir débito, tempo de ciclo e idade do item mais antigo e decidir melhorias.
- **Planeamento:** usar o débito das sprints anteriores para escolher uma quantidade realista de issues.

---

## 8. Ferramentas

Cada ferramenta acrescentada deve **estar a funcionar, ser usada por todos, ter evidência no relatório e estar justificada aqui**.

| Ferramenta | Para quê | Quem usa | Evidência | Justificação |
|---|---|---|---|---|
| Git e GitHub | Código, ramos, PRs, revisão | Todos | Histórico e PRs | Obrigatória |
| GitHub Projects | Quadro Kanban | Todos | Imagens do quadro | Obrigatória |
| WhatsApp | Dúvidas e demo ao coordenador | Todos | Capturas de ecrã | Canal indicado no enunciado |
| Mermaid (Markdown) | Diagrama de casos de uso | Todos | `docs/requisitos.md` | Versionável directamente no repositório e renderizado pelo GitHub |
| Vercel | Publicação online (opcional) | Todos | URL da aplicação | Valorizada na avaliação (+5%) e permite testar no telemóvel |
| Google Gemini | Apoio (ver secção 9) | Todos | Declaração no relatório | Obrigatória como apoio |

---

## 9. Regras de uso da IA (Actividade 8)

1. **Verificamos nas fontes oficiais** tudo o que a IA disser (Scrum Guide, Kanban Guide, GitHub Docs, Pro Git).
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
| Resposta obtida | A IA indicou três "papéis" (*Product Owner*, *Scrum Master* e *Equipa de Desenvolvimento*) e cinco eventos (*Sprint*, *Sprint Planning*, *Daily Scrum*, *Sprint Review* e *Sprint Retrospective*). |
| Diferença, omissão ou termo desactualizado | A resposta utiliza o termo desactualizado **"papéis"** em vez de **"responsabilidades"** (*accountabilities*), e refere **"Equipa de Desenvolvimento"** em vez de **"Developers"** dentro de uma única *Scrum Team*. |
| Secção do Guia que o comprova | *The Scrum Guide* (2020), secção **«Scrum Team»**. |
## 10. Dados pessoais

Todos os dados de alunos, encarregados de educação e funcionários usados em testes, demonstração e versão publicada são **fictícios**, em cumprimento da Lei n.º 22/11, de 17 de Junho.
