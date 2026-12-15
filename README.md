 Portal de Informações do DAAK

Plataforma aberta para centralizar informações, fortalecer a transparência e melhorar a comunicação entre o DAAK e a comunidade do Instituto de Ciência e Tecnologia (ICT) da Universidade Federal de São Paulo (UNIFESP).

> **Status do projeto:** em planejamento e desenvolvimento inicial.  
> **Meta inicial de lançamento:** 1º de março de 2027.

## Sobre o projeto

O Portal de Informações do DAAK pretende ser uma fonte central e permanente de informações de interesse da comunidade acadêmica do ICT.

A proposta vai além de um site de divulgação: o portal deverá contribuir para a transparência institucional, a preservação da memória estudantil, a comunicação do DA com os estudantes e, gradualmente, oferecer ferramentas de apoio à vida universitária.

O conteúdo público deverá ser acessível sem cadastro ou vínculo institucional. Funcionalidades que futuramente envolvam informações restritas ou pessoais terão controles de acesso e requisitos próprios de privacidade.

### Objetivos

- Centralizar informações atualmente dispersas entre diferentes canais e documentos.
- Facilitar o acesso a informações acadêmicas e institucionais.
- Ampliar a transparência das atividades da universidade e da representação estudantil.
- Melhorar a comunicação entre o DA e a comunidade.
- Preservar documentos, publicações e memória institucional entre diferentes gestões.
- Desenvolver gradualmente serviços e ferramentas úteis aos estudantes.
- Manter uma plataforma aberta, sustentável e potencialmente reutilizável por outras organizações estudantis.

## Público

O público inicial compreende os estudantes dos cursos atendidos pelo DA no ICT:

- Bacharelado Interdisciplinar em Ciência e Tecnologia (BICT/BCT);
- Ciência da Computação;
- Biotecnologia;
- Matemática Computacional;
- Engenharia da Computação;
- Engenharia de Materiais;
- Engenharia Biomédica.

O conteúdo público também deverá estar disponível a outros integrantes da comunidade acadêmica e a pessoas externas interessadas nas atividades do instituto.

## Escopo inicial: MVP

A primeira versão prioriza um **boletim informativo público**, formado por publicações continuamente atualizadas e edições periódicas que reúnam conteúdos já publicados.

O MVP contempla como escopo funcional:

- Página inicial com publicações recentes e comunicados importantes;
- Publicações com título, conteúdo, categoria, responsável, datas, links e anexos;
- Edições periódicas compostas por publicações existentes;
- Organização por categorias e períodos;
- Painel administrativo;
- Histórico e arquivo de publicações;
- Endereços permanentes para publicações e edições.

Busca avançada, filtros adicionais, agendamento e RSS são melhorias desejáveis, mas não devem comprometer a entrega do núcleo inicial.

### Evolução prevista

Após a consolidação do MVP, o projeto poderá evoluir para:

1. **Consolidação do portal:** busca, filtros, histórico detalhado, agendamento, RSS, acessibilidade e melhorias nos processos editoriais.
2. **Área do estudante:** autenticação, verificação de vínculo e informações restritas, conforme viabilidade e autorização institucional.
3. **Ferramentas acadêmicas:** montador de grade, consulta de disciplinas e organização de documentos pessoais.
4. **Participação e serviços:** achados e perdidos estruturado, solicitações, consultas e acompanhamento de demandas. Mecanismos de denúncia dependerão de avaliação específica de privacidade, segurança e responsabilidades.
5. **Integrações e reutilização:** integrações institucionais autorizadas e possível adaptação para outras organizações estudantis.

Essas etapas indicam uma direção de evolução, não um compromisso de implementação ou um cronograma rígido. A prioridade de cada funcionalidade deverá considerar sua necessidade, benefício, esforço, manutenção, riscos e dependências externas.

## Princípios do projeto

- **Centralização:** o portal será a fonte primária e permanente das informações publicadas pelo DA. Outros canais deverão divulgar e direcionar para o conteúdo original.
- **Transparência:** a origem e a natureza das informações deverão estar claras, distinguindo documentos oficiais, conteúdos do DA e contribuições de terceiros.
- **Acessibilidade:** o conteúdo deverá ser consultável em dispositivos móveis e por pessoas que utilizem tecnologias assistivas.
- **Continuidade institucional:** o acervo, a administração e o conhecimento necessário à manutenção deverão ser transferíveis entre gestões.
- **Autonomia:** o funcionamento do conteúdo público não deverá depender de integrações privilegiadas com a infraestrutura da UNIFESP.
- **Privacidade:** a coleta e o acesso a dados deverão ser proporcionais à finalidade de cada funcionalidade.
- **Evolução gradual:** a plataforma deverá priorizar entregas úteis e sustentáveis, evitando complexidade prematura.

## Tecnologias e arquitetura

A arquitetura proposta utiliza um monólito modular, com separação entre interface, API, persistência e armazenamento de arquivos.

| Componente | Tecnologia / abordagem proposta |
|---|---|
| Linguagem principal | TypeScript |
| Frontend | React + Vite |
| Backend | Node.js + Express |
| API | HTTP/JSON, com organização REST |
| Banco de dados | PostgreSQL |
| ORM e migrations | Drizzle ORM + Drizzle Kit (em avaliação) |
| Containerização local | Docker + Docker Compose |
| Versionamento | Git + GitHub |
| CI | GitHub Actions (alternativa recomendada) |
| Armazenamento de arquivos | Object Storage |

As tecnologias acima representam a referência técnica atual, não necessariamente decisões definitivas. Em particular, a escolha do Drizzle ORM ainda deverá ser validada por meio de um fluxo representativo de schema, consultas e migrations. Provedores de hospedagem e serviços também permanecem sujeitos a avaliação.

### Visão geral da arquitetura

```text
Usuário
   |
   v
Frontend (React)
   |
   | HTTP/JSON
   v
Backend (Node.js + Express)
   |                 |
   v                 v
PostgreSQL      Object Storage
```

O frontend apresenta o conteúdo e recebe as interações. O backend concentra as regras de negócio, validações e controles de acesso. O PostgreSQL armazena dados estruturados, enquanto documentos e outros arquivos são mantidos em armazenamento de objetos.

O portal deverá continuar disponibilizando seu conteúdo público mesmo que uma eventual integração institucional fique indisponível.

## Estrutura do repositório

A organização prevista é a de um monorepositório:

```text
portal-da/
├── apps/
│   ├── frontend/
│   └── backend/
├── packages/
│   └── shared/
├── docker/
├── docs/
├── scripts/
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

Essa estrutura é uma referência inicial e poderá ser ajustada conforme a implementação. O diretório `packages/shared` deverá conter somente elementos realmente compartilhados entre frontend e backend. Não é necessário criar diretórios ou abstrações antes de existir uma necessidade concreta.

## Documentação

Os documentos do projeto estão organizados por finalidade:

| Documento | Conteúdo |
|---|---|
| [`docs/CONCEPCAO-PORTAL.md`](docs/CONCEPCAO-PORTAL.md) | Síntese da finalidade, objetivos, público, princípios, funcionalidades e evolução do portal. |
| [`docs/REFERENCIA-TECNICA.md`](docs/REFERENCIA-TECNICA.md) | Síntese da arquitetura, tecnologias, infraestrutura, segurança e manutenção. |
| [`docs/ORGANIZACAO-DO-DESENVOLVIMENTO.md`](docs/ORGANIZACAO-DO-DESENVOLVIMENTO.md) | Organização do repositório, fluxo Git/GitHub, colaboração, qualidade e continuidade do desenvolvimento. |

As versões completas dos documentos de concepção e arquitetura permanecem como referências detalhadas de planejamento.

Em caso de dúvida sobre **o que o portal deve oferecer e por quê**, consulte a documentação conceitual. Para decisões sobre **como implementar e manter o sistema**, consulte a documentação técnica. A referência de organização complementa essas informações com orientações para o trabalho coletivo.

## Desenvolvimento

O ambiente local deverá utilizar Docker e Docker Compose para facilitar a execução em diferentes máquinas.

As instruções operacionais de instalação, configuração, execução e testes devem ser mantidas nesta seção ou em documentos específicos à medida que os comandos e scripts do repositório forem implementados e validados. Não se deve tratar uma estrutura planejada como se já estivesse necessariamente presente no repositório.

Antes de executar o projeto, consulte:

- `.env.example`, para identificar as variáveis de ambiente necessárias;
- `docker-compose.yml`, para conhecer os serviços locais configurados;
- Os `README.md` específicos de `apps/frontend` e `apps/backend`, caso existam.

Nunca versione credenciais, tokens, senhas ou arquivos `.env` com valores reais. Utilize dados fictícios nos ambientes de desenvolvimento e teste.

## Colaboração

O projeto pretende ser desenvolvido publicamente, permitindo contribuições da comunidade universitária e de pessoas externas.

O fluxo de colaboração recomendado utiliza:

1. Issues para registrar problemas, propostas e tarefas;
2. Branches de trabalho criadas a partir da `main`;
3. Commits pequenos e coerentes;
4. Pull Requests para revisão e integração;
5. Verificações e testes apropriados à alteração.

A branch `main` deverá permanecer funcional. Não é necessário manter uma branch permanente `develop` no início; o fluxo poderá ser revisto conforme a equipe e o processo de releases amadurecerem.

Antes de contribuir, consulte [`CONTRIBUTING.md`](CONTRIBUTING.md), quando disponível. Relatos de vulnerabilidades deverão seguir as orientações de [`SECURITY.md`](SECURITY.md), quando disponível.

## Privacidade e segurança

Código aberto não significa que dados de produção, credenciais, contas administrativas ou documentos privados sejam públicos.

O projeto deverá distinguir informações públicas, restritas e privadas. O backend deverá aplicar as permissões correspondentes; ocultar elementos na interface, por si só, não protege informações.

Funcionalidades que recebam denúncias, reclamações ou outros relatos sensíveis não fazem parte do MVP e exigirão avaliação própria de segurança, privacidade, retenção e responsabilidades antes de serem implementadas.

## Governança e continuidade

O portal deverá ser uma infraestrutura permanente do DA, não dependente de uma única gestão ou pessoa desenvolvedora.

A operação deverá priorizar:

- Controle institucional do domínio e das contas de infraestrutura, quando possível;
- Pelo menos dois responsáveis autorizados;
- Documentação de serviços, acessos e procedimentos;
- Backups independentes e testes periódicos de restauração;
- Transferência de administração e conhecimento entre gestões;
- Registro e acompanhamento dos custos recorrentes.

## Licença

**A licença de código aberto ainda não foi definida.**

A escolha deverá ser registrada antes da publicação formal do projeto, considerando as possibilidades de reutilização e as condições de compartilhamento de modificações.

---

O objetivo é construir uma plataforma aberta, acessível e sustentável que centralize informações, fortaleça a transparência e a participação estudantil e evolua para oferecer serviços de apoio à vida universitária, preservando sua autonomia e continuidade entre diferentes gestões.
"""
