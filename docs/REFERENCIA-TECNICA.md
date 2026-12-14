# Portal de Informações do Diretório Acadêmico

## Referência técnica

**Projeto:** Portal de Informações do Diretório Acadêmico da UNIFESP ---
ICT\
**Versão:** 0.1 --- Resumo de referência\
**Base:** Documento técnico v0.2 e discussões posteriores\
**Atualização:** 14 de dezembro de 2026

> Este arquivo é uma referência rápida para a equipe. O documento
> técnico completo continua sendo a referência detalhada para decisões,
> justificativas e requisitos. As tecnologias e os provedores abaixo não
> devem ser considerados definitivos quando estiverem identificados como
> propostas ou pendências.

## 1. Objetivo e princípios técnicos

O portal deverá ser uma aplicação independente da infraestrutura interna
da UNIFESP, com possibilidade de integração institucional futura sem
depender dela para disponibilizar o conteúdo público.

Princípios orientadores:

-   **Simplicidade:** evitar complexidade operacional desnecessária para
    uma equipe estudantil.
-   **Modularidade:** organizar o sistema por responsabilidades e
    domínios funcionais.
-   **Portabilidade:** evitar dependência desnecessária de um único
    provedor.
-   **Segurança e privacidade:** aplicar controles no backend e na
    infraestrutura.
-   **Continuidade:** permitir manutenção e transferência entre
    diferentes gestões.
-   **Evolução gradual:** implementar somente a complexidade necessária
    a cada etapa.

A arquitetura inicial será um **monólito modular**, não um conjunto de
microserviços.

## 2. Stack de referência

  -----------------------------------------------------------------------
  Camada                  Tecnologia de           Situação
                          referência              
  ----------------------- ----------------------- -----------------------
  Linguagem               TypeScript              Recomendada

  Frontend                React + Vite            Recomendada

  Backend                 Node.js + Express       Recomendada

  Banco de dados          PostgreSQL              Recomendado

  ORM e migrations        Drizzle ORM + Drizzle   Tendência atual; ainda
                          Kit                     em avaliação

  Containerização local   Docker + Docker Compose Recomendados

  Versionamento           Git + GitHub            Recomendados

  CI                      GitHub Actions          Alternativa recomendada
  -----------------------------------------------------------------------

### 2.1. Frontend

React com TypeScript será utilizado para a interface pública e o painel
administrativo. Vite será a ferramenta de desenvolvimento e build.

Diretrizes:

-   Interface responsiva, com atenção especial a dispositivos móveis.
-   Acesso ao backend exclusivamente por meio da API.
-   Separação entre páginas, componentes, serviços de API e lógica de
    apresentação.
-   Priorizar acessibilidade e evitar bibliotecas redundantes.

React Router, solução de estilização/componentes, validação de
formulários e ferramentas de testes deverão ser escolhidos durante a
implementação.

**Ponto a avaliar:** páginas públicas precisam de URLs estáveis e boa
possibilidade de indexação e compartilhamento. A estratégia de
renderização/pré-renderização deverá ser verificada durante o
desenvolvimento; não é necessário trocar de framework antecipadamente.

### 2.2. Backend

Node.js, Express e TypeScript serão utilizados na API e nas regras de
negócio.

Responsabilidades principais:

-   Gerenciar publicações, categorias e edições.
-   Gerenciar anexos e metadados de arquivos.
-   Validar entradas e aplicar regras de negócio.
-   Autenticar usuários administrativos e autorizar operações.
-   Controlar o acesso ao banco e ao armazenamento.
-   Registrar operações administrativas relevantes.
-   Integrar-se a serviços externos quando necessário.

A validação deverá ocorrer sempre no backend, mesmo quando houver
validação equivalente no frontend.

### 2.3. Banco de dados e ORM

PostgreSQL será o banco relacional da aplicação.

**Tendência atual: Drizzle ORM + Drizzle Kit.** A equipe demonstrou
preferência inicial pelo Drizzle por sua proximidade com SQL, schema
definido em TypeScript e migrations SQL explícitas. Essa preferência
ainda deve ser validada na implementação de um pequeno fluxo
representativo antes de ser tratada como decisão consolidada.

Fluxo de migrations proposto:

1.  Alterar o schema TypeScript.
2.  Gerar a migration com `drizzle-kit generate`.
3.  Revisar o SQL gerado e ajustá-lo quando necessário.
4.  Aplicar migrations no ambiente apropriado com `drizzle-kit migrate`.
5.  Versionar schema e migrations no Git.

`drizzle-kit push` pode ser útil em experimentação, mas não deverá
substituir o fluxo controlado de migrations versionadas em produção.

A equipe deverá compreender SQL, relacionamentos, índices, constraints,
transações e integridade referencial. O ORM não substitui esse
conhecimento.

## 3. Arquitetura da aplicação

Componentes principais:

1.  **Frontend:** interface pública e administrativa.
2.  **Backend:** API, regras de negócio, autenticação e autorização.
3.  **PostgreSQL:** dados estruturados.
4.  **Object Storage:** documentos e arquivos enviados ao portal.

Fluxo de comunicação:

``` text
Usuário
  |
  v
Frontend
  |
  | HTTP / JSON
  v
Backend
  |-------------------|
  v                   v
PostgreSQL       Object Storage
```

O backend deverá controlar o acesso aos dados e arquivos. O frontend não
deverá conter credenciais privilegiadas nem acessar diretamente o banco
de produção.

Arquivos não deverão ser armazenados como grandes objetos nas tabelas do
PostgreSQL. O banco manterá seus metadados e a referência ao objeto
armazenado.

## 4. Modelo de dados de referência

O modelo deverá contemplar, conforme a necessidade de cada etapa:

  Entidade                Finalidade
  ----------------------- -------------------------------------------------
  `User`                  Identidade interna do usuário
  `ExternalIdentity`      Vínculo com provedores externos de autenticação
  `Role` / `Permission`   Funções e permissões
  `Publication`           Publicação individual
  `Category`              Classificação de publicações
  `Edition`               Edição periódica
  `EditionPublication`    Associação entre edições e publicações
  `Attachment`            Metadados de arquivos
  `PublicationVersion`    Histórico de versões
  `PublicationRelation`   Relação entre publicações
  `AuditLog`              Registro de operações administrativas

O modelo deverá permitir que uma edição reúna publicações já existentes,
sem duplicar seu conteúdo. Também deverá distinguir datas de criação,
publicação, atualização e acontecimento.

A implementação efetiva das entidades deverá acompanhar o escopo do MVP;
a lista não significa que todas precisem ser construídas na primeira
entrega.

## 5. API

A comunicação entre frontend e backend será feita por HTTP e JSON,
seguindo organização REST.

Prefixo inicial recomendado:

``` text
/api/v1/
```

Recursos esperados para o MVP:

``` text
/api/v1/publications
/api/v1/categories
/api/v1/editions
/api/v1/attachments
/api/v1/auth
/api/v1/admin
```

Os contratos completos, formatos de resposta, códigos HTTP e regras de
paginação deverão ser especificados durante a implementação do MVP.

Respostas de erro não deverão expor credenciais, detalhes internos do
banco ou informações privadas.

## 6. Autenticação e autorização

### MVP

-   O conteúdo público deverá permanecer acessível sem login.
-   O painel administrativo exigirá autenticação.
-   Operações administrativas deverão verificar permissões no backend.
-   Senhas deverão ser armazenadas com hash seguro.
-   Sessões deverão ser protegidas, revogáveis e utilizadas sobre HTTPS.
-   Deverão existir proteções contra tentativas excessivas de login.
-   MFA deverá ser considerado quando disponível.

### Evolução futura

A autenticação deverá ser desacoplada dos módulos de negócio. O portal
manterá uma identidade interna (`User`) e poderá associá-la a provedores
externos por meio de `ExternalIdentity`.

Uma eventual integração institucional dependerá de autorização e dos
serviços disponibilizados pela UNIFESP. O portal não deverá solicitar
nem armazenar senhas institucionais.

É necessário distinguir:

-   **Autenticação:** confirmar a identidade.
-   **Verificação de vínculo:** determinar se existe vínculo
    institucional e sua categoria.
-   **Autorização:** definir o que a pessoa pode acessar ou fazer.

O controle de acesso poderá utilizar RBAC (funções e permissões), com
regras adicionais por curso, grupo ou recurso quando houver necessidade.

## 7. Hospedagem e infraestrutura

Alternativas iniciais a avaliar:

  Componente            Alternativa considerada
  --------------------- ----------------------------------------
  Frontend              Cloudflare Pages ou equivalente
  Backend               Render (PaaS) ou VPS
  PostgreSQL            Supabase
  Object Storage        Supabase Storage ou Cloudflare R2
  Backup independente   Provedor separado, como Cloudflare R2
  Domínio               Conta sob controle institucional do DA

Para o MVP, priorizar serviços gerenciados se o custo for compatível.
Uma VPS oferece maior controle, mas transfere à equipe responsabilidades
de atualização, firewall, monitoramento, segurança e recuperação.

O armazenamento permanente de documentos não deverá depender do
filesystem local da aplicação. Configurações e credenciais deverão ser
externas ao código.

O plano gratuito de um provedor não deverá ser considerado
automaticamente adequado à produção: limites, disponibilidade, backups e
condições de recuperação precisam ser verificados antes do lançamento.

## 8. Arquivos, backups e preservação

O Object Storage manterá os arquivos. O banco armazenará metadados como
identificador, nome original, chave do objeto, MIME, tamanho, hash
SHA-256, data de envio, responsável e publicação relacionada.

Banco e arquivos exigem backups independentes. Em particular, backup do
PostgreSQL não deve ser presumido como backup dos objetos do Storage.

Estratégia inicial de referência:

  Operação                                    Frequência proposta
  ------------------------------------------- ---------------------
  Backup do banco                             Diário
  Sincronização de arquivos novos/alterados   Diária
  Exportação geral do acervo                  Mensal
  Teste de restauração                        Trimestral

Adotar como referência a regra 3-2-1: três cópias, em dois meios ou
formas de armazenamento, com uma cópia independente. A restauração
deverá ser testada periodicamente.

O acervo deverá ser exportável em formatos abertos, incluindo
publicações em Markdown ou HTML, metadados em JSON ou CSV, documentos
originais e histórico necessário à reconstrução.

## 9. Segurança e privacidade

O sistema deverá distinguir dados **públicos, restritos e privados**.

-   O backend verificará autorização em toda operação com dados
    restritos ou privados.
-   Ocultar páginas ou botões no frontend não constitui controle de
    acesso.
-   Segredos, tokens e senhas nunca deverão ser versionados.
-   O repositório deverá conter `.env.example` sem valores reais.
-   Documentos privados não poderão ter URLs públicas permanentes sem
    controle de acesso.
-   URLs assinadas, quando utilizadas, deverão ter validade limitada.
-   Uploads deverão validar tipo real do arquivo, MIME, extensão e
    tamanho, além de utilizar nomes internos gerados pelo sistema.
-   Logs não deverão registrar senhas, tokens ou dados pessoais
    desnecessários.
-   Operações administrativas relevantes deverão ser auditáveis.

Funcionalidades que envolvam dados pessoais deverão ser avaliadas à luz
da LGPD, com definição de finalidade, acesso, retenção, correção,
exclusão e tratamento de incidentes. Denúncias e solicitações privadas
exigem análise específica e não fazem parte do MVP.

## 10. Testes, CI e implantação

A estratégia de qualidade deverá incluir, conforme a maturidade do
projeto:

-   Testes unitários de regras de negócio.
-   Testes de integração com banco e serviços.
-   Testes de API.
-   Testes de autorização e permissões.
-   Testes de interface dos fluxos essenciais.
-   Testes de restauração de backups.

GitHub Actions poderá automatizar instalação de dependências,
verificação de tipos, lint, testes e build.

A branch principal deverá permanecer funcional. A implantação em
produção deverá ocorrer somente após verificações e revisão apropriadas.
Migrations de banco precisam ser executadas de forma controlada no
processo de deploy.

## 11. Decisões ainda pendentes

Entre as decisões que exigem validação antes ou durante a implementação:

-   Confirmar Drizzle após um experimento prático de schema, consultas e
    migrations.
-   Definir versões estáveis e compatíveis das ferramentas.
-   Escolher bibliotecas de validação, autenticação, sessões e testes.
-   Definir solução de estilização e componentes.
-   Escolher provedores e planos de produção após comparar custos,
    limites e recuperação.
-   Definir domínio, DNS e monitoramento.
-   Investigar a viabilidade de integração institucional.
-   Definir licença open-source e responsáveis pela operação.

Mudanças de escopo ou de arquitetura deverão ser avaliadas também em
relação ao documento de concepção. Este resumo não substitui o documento
técnico completo.
