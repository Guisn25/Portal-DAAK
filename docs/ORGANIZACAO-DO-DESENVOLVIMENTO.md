# Portal de Informações do Diretório Acadêmico

## Organização do repositório e do desenvolvimento

**Projeto:** Portal de Informações do Diretório Acadêmico da UNIFESP ---
ICT\
**Versão:** 0.1 --- Resumo de referência\
**Base:** Documento técnico v0.2 e discussões posteriores\
**Atualização:** 14 de dezembro de 2026

> Este arquivo apresenta uma organização inicial para facilitar o
> trabalho coletivo. A estrutura poderá ser ajustada conforme o código
> crescer. Não se deve criar diretórios, camadas ou abstrações sem uma
> necessidade concreta.

## 1. Organização do repositório

Recomenda-se um **monorepositório**, mantendo frontend, backend,
configurações e documentação no mesmo repositório Git.

Estrutura de referência:

``` text
portal-da/
├── apps/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   ├── hooks/
│   │   │   ├── routes/
│   │   │   ├── types/
│   │   │   └── styles/
│   │   └── package.json
│   │
│   └── backend/
│       ├── src/
│       │   ├── modules/
│       │   ├── middlewares/
│       │   ├── config/
│       │   ├── lib/
│       │   └── server.ts
│       ├── drizzle/
│       └── package.json
│
├── packages/
│   └── shared/
│       └── src/
│
├── docker/
├── docs/
├── scripts/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
└── README.md
```

Esta é uma estrutura de referência, não uma exigência de que todos os
diretórios sejam criados imediatamente.

### 1.1. Responsabilidade dos diretórios principais

  Diretório            Responsabilidade
  -------------------- ---------------------------------------------------
  `apps/frontend/`     Aplicação React
  `apps/backend/`      API, regras de negócio e persistência
  `packages/shared/`   Tipos ou schemas realmente compartilhados
  `docker/`            Arquivos auxiliares de containerização
  `docs/`              Documentação técnica e de contribuição
  `scripts/`           Scripts de desenvolvimento, manutenção e operação
  `drizzle/`           Migrations geradas e versionadas pelo Drizzle Kit

`packages/shared` deverá ser utilizado somente quando houver elementos
efetivamente compartilhados entre frontend e backend. Não é necessário
centralizar todos os tipos ou criar abstrações artificiais.

## 2. Organização interna do backend

O backend deverá ser organizado por módulos de domínio, mantendo
separadas as responsabilidades de HTTP, regras de negócio, persistência
e validação.

Exemplo:

``` text
apps/backend/src/
├── modules/
│   ├── publications/
│   │   ├── publications.routes.ts
│   │   ├── publications.controller.ts
│   │   ├── publications.service.ts
│   │   ├── publications.repository.ts
│   │   └── publications.schema.ts
│   │
│   ├── categories/
│   ├── editions/
│   ├── attachments/
│   ├── users/
│   └── auth/
│
├── middlewares/
├── config/
├── lib/
└── server.ts
```

Responsabilidades:

-   **Routes:** definem endpoints e associam middlewares e controllers.
-   **Controllers:** recebem requisições HTTP e organizam as respostas.
-   **Services:** implementam regras de negócio.
-   **Repositories:** concentram operações de persistência no banco.
-   **Schemas:** validam entradas e formatos esperados.
-   **Middlewares:** implementam funções transversais, como autenticação
    e tratamento de requisições.
-   **Config:** reúne configurações da aplicação.
-   **Lib:** concentra integrações e recursos compartilhados de
    infraestrutura.

A separação deve ser aplicada com bom senso. Operações muito simples não
precisam obrigatoriamente de todas as camadas.

## 3. Organização interna do frontend

O frontend deverá separar páginas, componentes reutilizáveis, rotas,
comunicação com a API e lógica de apresentação.

``` text
apps/frontend/src/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── publications/
│   ├── forms/
│   └── admin/
│
├── pages/
│   ├── home/
│   ├── publications/
│   ├── editions/
│   ├── archive/
│   └── admin/
│
├── services/
│   ├── api/
│   ├── publications/
│   ├── editions/
│   └── auth/
│
├── hooks/
├── routes/
├── types/
└── styles/
```

-   **Pages:** páginas associadas às rotas.
-   **Components:** elementos reutilizáveis da interface.
-   **Services:** comunicação com a API e tratamento de respostas.
-   **Hooks:** lógica reutilizável baseada em hooks do React.
-   **Routes:** definição e configuração das rotas.
-   **Types:** tipos locais do frontend.
-   **Styles:** estilos e recursos visuais.

Componentes de apresentação não deverão concentrar diretamente chamadas
ao backend. A comunicação deverá passar pelos serviços apropriados.

## 4. Git e colaboração

O código deverá ser mantido em repositório público no GitHub, com
contribuições integradas por Pull Requests.

### 4.1. Branch principal e branches de trabalho

Fluxo inicial recomendado:

-   `main`: branch principal; deve permanecer funcional e conter apenas
    alterações integradas e revisadas.
-   Branches de trabalho: criadas a partir de `main` para implementar
    funcionalidades, corrigir bugs ou realizar tarefas específicas.

Exemplos de nomes:

``` text
feat/publication-editor
fix/publication-date
docs/setup-instructions
refactor/auth-module
```

Não é necessário criar uma branch permanente `develop` no início. Uma
estrutura com `main` e branches curtas de trabalho tende a ser mais
simples para uma equipe pequena. O fluxo poderá ser revisto se o
processo de releases exigir outra organização.

### 4.2. Fluxo de trabalho recomendado

1.  Criar ou selecionar uma Issue que descreva a tarefa.
2.  Criar uma branch de trabalho a partir da `main` atualizada.
3.  Implementar a alteração em commits pequenos e coerentes.
4.  Executar localmente as verificações relevantes.
5.  Abrir um Pull Request para `main`, explicando o que foi alterado e
    como testar.
6.  Solicitar revisão de outra pessoa sempre que possível.
7.  Corrigir os pontos identificados e garantir que as verificações
    automatizadas passem.
8.  Integrar o Pull Request após aprovação e validação.

Evitar trabalhar diretamente na `main`. Não integrar alterações sem
revisão apenas para manter o ritmo de desenvolvimento.

### 4.3. Pull Requests

Cada Pull Request deverá, de forma proporcional ao tamanho da mudança:

-   Explicar o objetivo e o contexto.
-   Indicar a Issue relacionada, quando houver.
-   Resumir as principais alterações.
-   Informar como testar.
-   Apontar mudanças em banco, migrations, variáveis de ambiente ou
    infraestrutura.
-   Incluir imagens ou evidências quando forem úteis para alterações de
    interface.

Pull Requests grandes e com muitas mudanças não relacionadas dificultam
a revisão. Preferir alterações menores e focadas.

### 4.4. Commits

Os commits devem descrever alterações de maneira clara e objetiva.
Exemplos:

``` text
feat: add publication creation endpoint
fix: validate publication date
docs: update local setup instructions
refactor: separate publication queries
test: cover publication permissions
```

O formato acima é uma convenção sugerida para facilitar a leitura do
histórico; a equipe deverá adotá-la de maneira consistente se decidir
utilizá-la.

## 5. Issues e planejamento

GitHub Issues poderão ser utilizadas para registrar:

-   Funcionalidades.
-   Bugs.
-   Tarefas técnicas.
-   Melhorias de documentação.
-   Débitos técnicos.
-   Investigações e decisões pendentes.

Cada Issue deverá descrever o problema ou objetivo, evitando tarefas
vagas. Quando possível, incluir critérios de conclusão ou condições para
considerar a tarefa pronta.

Projetos e quadros do GitHub poderão ser utilizados se ajudarem a
acompanhar o trabalho, mas não precisam ser configurados antes de
existir necessidade real.

## 6. Qualidade e integração contínua

GitHub Actions poderá executar automaticamente, em Pull Requests e
atualizações da branch principal:

1.  Instalação de dependências.
2.  Verificação de tipos TypeScript.
3.  Lint.
4.  Testes automatizados.
5.  Build do frontend e backend.

As verificações obrigatórias deverão ser definidas conforme o projeto
amadurecer. A `main` deverá permanecer em estado funcional.

A implantação em produção deverá ser separada das verificações de CI e
não deverá ocorrer a partir de qualquer branch de trabalho. Migrations
deverão ser aplicadas por procedimento controlado.

## 7. Ambientes de desenvolvimento

Manter ambientes distintos:

-   **Desenvolvimento:** ambiente local de cada integrante, com dados
    fictícios.
-   **Teste:** ambiente compartilhado para validar integrações e fluxos
    antes da produção.
-   **Produção:** ambiente público, com dados reais e acesso
    administrativo restrito.

Docker e Docker Compose deverão facilitar a execução local e reduzir
diferenças entre máquinas.

Dados de produção não deverão ser copiados indiscriminadamente para
desenvolvimento ou teste. Quando dados reais forem indispensáveis para
uma investigação, será necessário avaliar autorização, minimização e
anonimização.

## 8. Documentação e arquivos do repositório

Arquivos recomendados na raiz:

  -----------------------------------------------------------------------
  Arquivo                             Finalidade
  ----------------------------------- -----------------------------------
  `README.md`                         Apresentação do projeto e
                                      instruções iniciais

  `CONTRIBUTING.md`                   Como preparar o ambiente e
                                      contribuir

  `SECURITY.md`                       Como comunicar vulnerabilidades

  `.env.example`                      Variáveis necessárias, sem
                                      credenciais reais

  `.gitignore`                        Arquivos locais e sensíveis que não
                                      devem ser versionados
  -----------------------------------------------------------------------

A pasta `docs/` deverá concentrar documentação de arquitetura, decisões
técnicas e procedimentos operacionais.

Os dois resumos de referência podem ser mantidos em:

``` text
docs/
├── REFERENCIA-TECNICA.md
└── ORGANIZACAO-DO-DESENVOLVIMENTO.md
```

Os documentos completos de planejamento continuam sendo referências
detalhadas. Os resumos devem ser atualizados quando decisões relevantes
forem confirmadas e incorporadas ao planejamento.

## 9. Segurança do repositório

O repositório público deverá conter código, documentação, testes e dados
fictícios --- nunca dados privados de produção.

Não versionar:

-   Arquivos `.env` com valores reais.
-   Senhas, tokens, chaves privadas ou credenciais.
-   Dumps de produção.
-   Documentos privados ou dados pessoais.
-   Chaves administrativas de provedores.

Credenciais deverão ser armazenadas em mecanismos apropriados de
configuração e gerenciamento de segredos. O `.env.example` deve
apresentar apenas nomes de variáveis e valores ilustrativos não
sensíveis.

## 10. Continuidade entre equipes

A organização deverá permitir que novas pessoas compreendam, executem e
mantenham o projeto.

Para isso:

-   Manter instruções de instalação, configuração, testes e deploy.
-   Documentar decisões técnicas relevantes.
-   Registrar serviços externos e custos recorrentes.
-   Manter pelo menos dois responsáveis autorizados pela infraestrutura.
-   Não depender de contas pessoais de um único integrante.
-   Documentar backup, restauração, migrations e transferência de
    administração.

A documentação e o histórico do Git fazem parte da continuidade
institucional do portal, não apenas do processo de desenvolvimento.
