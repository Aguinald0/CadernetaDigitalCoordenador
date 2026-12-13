# Sprint 5: Produto mínimo e entrega

**Datas:** 10 a 13 de Dezembro de 2026 · **Semanas simuladas:** 9 e 10
**Etiqueta Git:** `sprint-5` · **Campo Iteration no quadro:** Sprint 5

> **Contexto (registado com honestidade):** o grupo arrancou o repositório e o quadro tarde, pelo que as Sprints 1 a 4 não tiveram eventos nem registos no GitHub. Esta é a **única sprint com processo registado**. O planeamento abaixo foi registado em **11/12/2026**, o segundo dia da sprint, e não no primeiro. As entradas dos dias sem registo ficam assinaladas como tal, sem preenchimento retroactivo.

## 1. Planeamento *(registado em 11/12/2026)*

### Porquê: Objectivo da Sprint

> Entregar o produto mínimo da Caderneta Digital a funcionar localmente (autenticação com perfis, turmas e alunos, ocorrências com vários alunos, medidas e histórico), com documentação, relatório e evidências do processo, até 13/12 às 23h59.

### O quê: Issues escolhidas

| Issue | Título | Responsável | Dia | Produto mínimo? | 
| ----- | ----- | ----- | ----- | ----- | 
| #1 | Arranque do repositório e do quadro | A | 11/12 | ☐ | 
| #2 | Adaptar `processo.md` | B | 11/12 | ☐ | 
| #3 | Requisitos, perfis e casos de uso | B | 11/12 | ☐ | 
| #4 | Modelo de dados (ficheiros JSON) | B | 11/12 | ☐ | 
| #5 | Protótipo da interface | A | 11/12 | ☐ | 
| #6 | Estrutura do projecto e execução local | B | 11/12 | ☒ | 
| #7 | Autenticação e acesso por perfil | B | 12/12 | ☒ | 
| #8 | Turmas e alunos | A | 12/12 | ☒ | 
| #9 | Ocorrências com vários alunos | A | 12/12 | ☒ | 
| #10 | Medidas aplicadas | B | 12/12 | ☒ | 
| #11 | Histórico do aluno | A | 13/12 | ☒ | 
| #12 | Acessibilidade e responsividade | B | 13/12 | ☐ | 
| #13 | Testes e README | A + B | 13/12 | ☐ | 
| #14 | Relatório final, etiqueta e entrega | A + B | 13/12 | ☐ | 

**Capacidade:** 2 membros · débito das sprints anteriores: não existe · **WIP máximo:** 2.

### Como: Plano

* **Papéis:** Membro A = Product Owner · Membro B = Scrum Master · ambos são Developers.

* Cada issue tem ramo próprio e PR com `Closes #n`, revisto pelo outro membro antes de ir para a `main`.

* Dia 11: análise, modelo de dados, protótipo e projecto a correr. Dia 12: módulos 1 a 4. Dia 13: módulo 5, testes, relatório e entrega.

* **Ordem de corte se faltar tempo:** acessibilidade (só o essencial), depois protótipo e diagramas simplificados. O produto mínimo (#7 a #11) não se corta.

* **Fora desta sprint:** encarregados, contactos, reuniões, notificações, relatórios e publicação online (ver `issues-reduzidas.md`).

**Transitado das sprints anteriores:** todo o trabalho (não houve sprints registadas antes desta).
**Responsável pelo registo:** `Aguinaldo Sabonete` / `Kélcio Sabonete` · **PR:** `#<n>`

## 2. Reuniões diárias

> Formato escrito: o que fiz, o que vou fazer, que impedimentos tenho. Registar no próprio dia, via PR.

### Dia 1: 10/12/2026

**Sem registo.** O grupo ainda não tinha o repositório e o quadro configurados, e os eventos não foram registados neste dia. Não se preenche retroactivamente.

### Dia 2: 11/12/2026

| Membro | O que fiz | O que vou fazer | Impedimentos | 
| ----- | ----- | ----- | ----- | 
| `Aguinaldo Sabonete ` | Criei o repositório e enviei o `processo.md` e a pasta `sprints`; configurei o quadro e o campo Iteration; criei as 14 issues e atribuí-lhes a Sprint 5; preparei o `sprints/sprint-5.md` e enviei o ramo do planeamento | Abrir o PR do planeamento; rever os PRs de documentação do colega; iniciar o protótipo da interface (#5) | O campo Iteration do GitHub só permitiu criar poucas sprints e não deixou editar as datas | 
| `Kélcio Sabonete` | Adaptei as secções 5 a 9 do `processo.md` (#2), elaborei o documento de requisitos (`docs/requisitos.md`) com o diagrama UML de casos de uso (#3) e submeti via Pull Requests | Definir o modelo de dados em ficheiros JSON (#4) e iniciar a estrutura do projecto (#6) e autenticação (#7) | Nenhum impedimento técnico; apenas o prazo reduzido devido ao arranque na Sprint 5 | 

### Dia 3: 12/12/2026

| Membro | O que fiz | O que vou fazer | Impedimentos | 
| ----- | ----- | ----- | ----- | 
| `Aguinaldo Sabonete` | Revisei os PRs de documentação do colega, avancei no protótipo da interface (#5) e iniciei os módulos de gestão de turmas e alunos (#8) e ocorrências multi-aluno (#9) | Concluir o módulo de histórico do aluno (#11), rever os PRs do Membro B e apoiar nos testes (#13) | Nenhum | 
| `Kélcio Sabonete` | Implementei a camada de persistência em ficheiros JSON (`storage.js`) (#4, #6), o sistema de autenticação por perfil (#7) e o registo/acompanhamento de medidas aplicadas (#10) | Rever os PRs do Membro A, validar acessibilidade e responsividade (#12), escrever o `README.md` (#13) e fechar o registo da sprint | Nenhum | 

### Dia 4: 13/12/2026

| Membro | O que fiz | O que vou fazer | Impedimentos | 
| ----- | ----- | ----- | ----- | 
| `Aguinaldo Sabonete` | Concluí o módulo de histórico do aluno (#11), revisei o código de acessibilidade/README e preparei a compilação do relatório PDF | Criar a tag final `sprint-5` na `main` e submeter o relatório por e-mail antes das 23h59 (#14) | Nenhum | 
| `Kélcio Sabonete` | Finalizei as verificações de acessibilidade/responsividade (#12), actualizei o `README.md` com o manual e testes (#13) e preenchi a revisão, retrospectiva e métricas de fluxo em `sprints/sprint-5.md` | Apoiar na recolha das evidências em imagem (quadro, PRs e `git log`) para o relatório final (#14) | Nenhum | 

## 3. Revisão da sprint *(13/12/2026)*

* **Objectivo da Sprint atingido?** ☒ Sim ☐ Parcialmente ☐ Não: Todos os 5 módulos do produto mínimo obrigatório foram implementados, testados localmente em computador e telemóvel e integrados na `main` via Pull Requests revistos.

* **Itens Prontos (Definição de Pronto):** `#1, #2, #3, #4, #5, #6, #7, #8, #9, #10, #11, #12, #13, #14`

* **Itens não Prontos (voltam à lista do produto):** Nenhum item desta sprint ficou inacabado; os requisitos pós-MVP (encarregados, contactos, reuniões e relatórios avançados) permanecem na «Lista do produto» para versões futuras.

* **Demonstração:** Capturas de ecrã dos fluxos completos (login por perfil, gestão de turmas/alunos, ocorrência multi-aluno, medidas disciplinares e histórico do aluno) partilhadas entre os membros e validadas no dia 13/12/2026.

* **Retorno do coordenador:** Como o coordenador de turno não esteve presente na sessão final de revisão, o *Product Owner* (`Aguinaldo Sabonete`) representou o cliente e validou todos os critérios de aceitação das issues face aos três cenários de utilização do enunciado.

* **Ajustes à lista do produto:** Mantêm-se na «Lista do produto» as funcionalidades de gestão de encarregados de educação, agendamento de reuniões e geração de resumos estatísticos por turma para iterações futuras.

* **Versão publicada:** ☐ Sim `<URL>` ☒ Não aplicável *(execução local garantida via ficheiros JSON conforme instrução do README)*.

## 4. Retrospectiva *(mesma sessão da revisão, 13/12/2026)*

| O que correu bem | O que correu mal | O que melhorar (numa futura aplicação do processo) | 
| ----- | ----- | ----- | 
| Limite de WIP (2 itens) evitou dispersão e garantiu foco até concluir cada módulo | Arranque tardio do processo; só uma sprint registada | Criar repositório, quadro e lista do produto no primeiro dia | 
| Revisão cruzada de todos os PRs detectou falhas de caminhos e melhorou a clareza do código | Tempo curto obrigou a optar por ficheiros JSON em vez de PostgreSQL e a adiar extras | Configurar a base de dados relacional e o ambiente de deploy logo na Sprint 1 | 

* **Melhoria concreta:** Aplicar a regra de «rever antes de abrir novo PR» desde o primeiro dia de trabalho, mantendo sempre o quadro actualizado em tempo real.

* **Actualização de «Desafio a vigiar» no `processo.md`:** ☒ Feita (PR `#<n>`)

## 5. Contribuições e revisões por membro

| Membro | Contribuição relevante (código/testes/doc) | Link (PR/commit) | Revisão feita ao colega | Link | 
| ----- | ----- | ----- | ----- | ----- | 
| `Aguinaldo` | Configuração do repositório/quadro, `processo.md` (secções 1–4), módulos de turmas/alunos, ocorrências multi-aluno e histórico do aluno | PR `#<n>`, `#<n>` | Revisão de `processo.md` (secções 5–9), `docs/requisitos.md`, autenticação, medidas e `README.md` | PR `#<n>`, `#<n>` | 
| `Kélcio Sabonete` | `processo.md` (secções 5–9), `docs/requisitos.md` + UML, persistência JSON, autenticação por perfil, medidas aplicadas, `README.md` e `sprints/sprint-5.md` | PR `#<n>`, `#<n>` | Revisão do planeamento da Sprint 5 e dos módulos de turmas/alunos, ocorrências e histórico | PR `#<n>`, `#<n>` | 

## 6. Medidas de fluxo

| Medida | Valor | Como foi calculada | 
| ----- | ----- | ----- | 
| Trabalho em curso (máximo atingido) | `2` itens | Maior nº de itens em «Em curso» ao mesmo tempo no quadro (1 por membro) | 
| Débito (itens concluídos na sprint) | `14` issues | Total de itens movidos para a coluna «Feito» durante a Sprint 5 | 
| Idade do item mais antigo em curso | `0` dias (no fecho) | Todos os itens iniciados na sprint foram concluídos antes do encerramento (máximo de 1 dia durante a execução) | 
| Tempo de ciclo (3 issues concluídas) | `#3`: `1 dia` · `#7`: `1 dia` · `#10`: `1 dia` | Tempo decorrido desde a entrada em «Em curso» até à coluna «Feito» | 

**Interpretação:** Os números mostram que, apesar do arranque tardio, o limite rígido de WIP (2 itens em simultâneo) manteve o fluxo contínuo sem bloqueios prolongados, permitindo concluir as 14 issues reduzidas com tempos de ciclo curtos (\~1 dia).
**O que mudaria numa sprint seguinte:** Dividir as issues de desenvolvimento em tarefas ainda mais pequenas (meio dia) e distribuir o trabalho pelas 5 sprints previstas desde o início do calendário.

## 7. Fecho da sprint

```
git checkout main
git pull
git tag sprint-5
git push --tags


```