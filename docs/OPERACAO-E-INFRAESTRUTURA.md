
# Operação e infraestrutura

> **Status:** documento preliminar de planejamento.  
> **Escopo:** ambientes, acessos institucionais, banco de dados, migrations, segurança operacional, backups e continuidade da infraestrutura.

Este documento reúne as diretrizes inicialmente estabelecidas para a operação e a manutenção técnica do Portal de Informações do Diretório Acadêmico.

Seu conteúdo deverá ser revisado durante o desenvolvimento e discutido com a equipe do DAAK. As decisões aqui registradas representam o planejamento atual e poderão ser modificadas conforme a experiência de implementação, as necessidades institucionais e as condições de manutenção.

O objetivo é garantir que a infraestrutura seja segura, sustentável, compreensível e independente de uma única pessoa ou gestão.

---

## 1. Princípios gerais

A operação do portal deverá seguir os seguintes princípios:

- **Controle institucional:** contas, serviços e recursos essenciais deverão permanecer sob controle do DAAK, sempre que possível.
- **Autonomia:** a infraestrutura deverá permitir migração entre provedores e recuperação dos dados sem dependência excessiva de um serviço específico.
- **Segurança:** credenciais, dados privados e operações administrativas deverão receber proteção adequada.
- **Continuidade:** a manutenção não deverá depender exclusivamente de uma pessoa ou gestão.
- **Simplicidade:** evitar serviços, ferramentas e procedimentos que acrescentem complexidade sem benefício concreto.
- **Transparência:** tornar públicas as informações sobre a operação e a preservação do acervo sempre que isso não comprometer a segurança ou a privacidade.
- **Documentação:** registrar os procedimentos necessários para que outras pessoas possam assumir a administração e a manutenção.

A escolha de ferramentas e provedores deverá considerar não apenas o custo inicial, mas também os custos recorrentes, os limites dos planos, a possibilidade de exportação e a responsabilidade operacional transferida à equipe.

## 2. Ambientes

O projeto deverá manter separação entre desenvolvimento, testes automatizados e produção.

### 2.1. Desenvolvimento

Ambiente local de cada integrante, executado preferencialmente por Docker e Docker Compose.

A configuração atual contempla:

- Frontend;
- Backend;
- Banco de dados PostgreSQL;
- Serviço separado para execução de migrations.

O ambiente deverá permitir que cada desenvolvedor trabalhe sem depender de uma instalação compartilhada ou de um banco de produção.

Dados fictícios deverão ser utilizados para desenvolvimento. A implementação de seeds reproduzíveis será realizada quando os modelos e funcionalidades estiverem suficientemente estáveis.

### 2.2. Testes automatizados e integração contínua

Ambiente isolado, executado pelo GitHub Actions utilizando Docker.

A configuração atual contempla:

- Banco PostgreSQL temporário;
- Serviço de execução de migrations;
- Execução dos testes automatizados.

O banco deverá ser preparado antes dos testes que dependam de sua estrutura. Dessa forma, o processo de integração contínua poderá verificar não apenas o código, mas também a aplicação das migrations.

O fluxo de testes automatizados não deverá depender de um projeto Supabase externo.

### 2.3. Testes manuais e validações pontuais

Existe atualmente um projeto Supabase destinado a experimentações e validações específicas.

Esse ambiente poderá ser utilizado quando algum integrante precisar testar recursos ou comportamentos que não estejam contemplados pelo ambiente Docker.

Ele não constitui parte obrigatória do fluxo cotidiano de desenvolvimento e testes, nem deverá ser considerado ambiente de produção.

Não será criado, neste momento, outro projeto Supabase exclusivamente para testes compartilhados.

### 2.4. Produção

O ambiente de produção será independente dos ambientes de desenvolvimento e testes.

Deverá utilizar infraestrutura sob controle institucional do DAAK, sempre que possível, e receber apenas versões consideradas adequadas para implantação.

A escolha dos provedores de hospedagem, banco de dados, armazenamento e domínio ainda está em aberto.

Alternativas como Supabase, Render e outros serviços poderão ser avaliadas considerando custos, disponibilidade, segurança, limites operacionais e facilidade de migração.

A produção não deverá ser utilizada para experimentações ou testes rotineiros.

Dados reais de produção não deverão ser copiados indiscriminadamente para ambientes de desenvolvimento ou teste. Caso sejam indispensáveis para alguma investigação, será necessário avaliar autorização, minimização e anonimização.

---

## 3. Acessos e governança institucional

A infraestrutura deverá pertencer institucionalmente ao DAAK, evitando dependência de contas pessoais ou da permanência de integrantes específicos.

A administração será realizada por pessoas identificadas, utilizando suas próprias contas individuais e permissões compatíveis com suas responsabilidades.

### 3.1. GitHub e repositório

A intenção é transferir o repositório para uma organização institucional do DAAK no GitHub.

A organização deverá ser administrada por contas individuais, sem compartilhamento de credenciais entre integrantes.

A transferência depende da criação de uma organização adequada ou da obtenção de acesso administrativo a uma organização institucional já existente. Esse procedimento será realizado em articulação com a gestão responsável.

Enquanto isso não acontecer, o desenvolvimento poderá continuar no repositório atual.

### 3.2. Contribuições

O projeto deverá permitir contribuições de pessoas externas ao DAAK, inclusive de estudantes e colaboradores que não façam parte da equipe administrativa.

A contribuição deverá ocorrer preferencialmente por forks e Pull Requests, sem necessidade de conceder acesso direto ao repositório institucional.

Durante a fase inicial de desenvolvimento e preparação do primeiro lançamento, a participação poderá permanecer limitada à equipe do DAAK e a pessoas próximas autorizadas pela equipe.

Após o lançamento inicial, a intenção é abrir as contribuições ao público.

A autoria dos commits deverá permanecer associada às contas pessoais de seus respectivos autores. A representação institucional será exercida por meio das permissões e aprovações concedidas na organização, não pelo compartilhamento de uma conta institucional.

### 3.3. Revisão e integração de alterações

Alterações deverão ser submetidas por Pull Requests, evitando modificações diretas na branch principal.

A integração deverá depender de revisão e aprovação institucional.

A diretriz inicial é exigir pelo menos duas aprovações de membros autorizados do DAAK para alterações na branch principal.

A quantidade de aprovações, as branches protegidas e os requisitos específicos poderão ser ajustados conforme a estrutura de branches e a organização do desenvolvimento evoluírem.

A implementação técnica dessas restrições deverá ser verificada na configuração do GitHub. A política de governança não deverá ser considerada automaticamente garantida apenas pela existência de regras de proteção de branches.

A definição da estrutura definitiva de branches, incluindo a eventual adoção de uma branch `develop`, ficará a cargo da equipe.

### 3.4. Administração e responsáveis

Deverão existir pelo menos dois administradores institucionais autorizados para os recursos essenciais do projeto.

Como proposta inicial, essa responsabilidade poderá ser dividida entre:

- Coordenador Geral do DAAK, como referência institucional;
- Tech Lead ou responsável técnico, como referência para a administração técnica.

A composição definitiva será discutida pela equipe e poderá mudar conforme a organização de cada gestão.

A existência desses dois responsáveis não significa que todas as atividades técnicas devam ser concentradas neles. Pessoas com conhecimentos específicos poderão receber permissões e responsabilidades delimitadas, conforme a necessidade.

A administração deverá evitar tanto a dependência de uma única pessoa quanto a concessão indiscriminada de privilégios.

### 3.5. Outros serviços e provedores

A titularidade institucional deverá abranger, sempre que possível:

- GitHub Organization e repositório;
- Provedor de hospedagem;
- Banco de dados;
- Object Storage;
- Domínio e DNS;
- Serviços de monitoramento e outros recursos essenciais.

A distribuição das permissões poderá ser diferente em cada serviço. Uma pessoa poderá administrar determinado componente sem necessariamente possuir acesso administrativo aos demais.

As mudanças nessa estrutura serão definidas pela gestão e pelas pessoas responsáveis por cada área.

### 3.6. Autenticação e proteção de contas

As contas com acesso administrativo deverão utilizar autenticação multifator (MFA), sempre que disponível.

Credenciais não deverão ser compartilhadas entre pessoas. O acesso deverá ser concedido individualmente e revogado quando deixar de ser necessário.

Os procedimentos de recuperação de contas e transferência de administração deverão ser documentados.

---

## 4. Banco de dados e migrations

O banco de dados principal será PostgreSQL, com Drizzle ORM e Drizzle Kit para definição do schema e gerenciamento de migrations.

O fluxo deverá preservar o histórico das alterações estruturais e permitir que os ambientes sejam reconstruídos de maneira reproduzível.

### 4.1. Geração e versionamento

Cada desenvolvedor deverá gerar as migrations necessárias em seu ambiente local, junto às alterações correspondentes no código.

O fluxo de referência será:

1. Alterar o schema TypeScript.
2. Gerar a migration utilizando `drizzle-kit generate`.
3. Revisar o SQL gerado e realizar os ajustes necessários.
4. Aplicar a migration no ambiente local com `drizzle-kit migrate`.
5. Versionar o schema e os arquivos de migration junto às alterações do projeto.
6. Submeter as alterações por Pull Request.

As migrations deverão ser revisadas antes da integração, especialmente quando envolverem alterações destrutivas, mudanças de estrutura relevantes ou operações que possam afetar dados existentes.

O uso de `drizzle-kit push` poderá ocorrer em experimentações, mas não deverá substituir o fluxo de migrations versionadas nos ambientes compartilhados e de produção.

### 4.2. Conflitos entre migrations

Conflitos poderão ocorrer quando diferentes integrantes desenvolverem alterações no banco simultaneamente.

A resolução deverá considerar o estado atualizado da branch de referência e o histórico de migrations já integradas.

Como diretriz:

- Novas migrations deverão ser geradas considerando o schema atualizado.
- Alterações conflitantes deverão ser discutidas e resolvidas antes da integração.
- A resolução poderá ocorrer por comentários e discussões no próprio Pull Request, com participação dos desenvolvedores envolvidos.
- A responsabilidade pela resolução será definida conforme o contexto, sem exigência de que uma pessoa específica sempre assuma essa tarefa.

Migrations já aplicadas em ambientes compartilhados ou em produção não deverão ser editadas retroativamente. Correções deverão ser realizadas por meio de novas migrations.

### 4.3. Integração contínua

O GitHub Actions deverá aplicar as migrations no banco PostgreSQL temporário antes da execução dos testes de integração que dependam do banco.

Esse processo deverá verificar se o schema e o histórico de migrations conseguem preparar corretamente um banco novo.

O ambiente de CI não deverá depender de credenciais ou de um banco externo permanente.

### 4.4. Migrations em produção

A aplicação de migrations em produção deverá ocorrer por um procedimento controlado, independente da inicialização normal do backend.

As migrations poderão ser incorporadas ao processo de implantação, desde que sua execução seja explícita e previsível.

O backend não deverá aplicar migrations automaticamente a cada inicialização.

Antes de alterações relevantes no banco, deverão ser avaliados os riscos para os dados existentes e a possibilidade de recuperação.

---

## 5. Segurança e permissões

A arquitetura atual prevê que o frontend se comunique com o backend por meio da API HTTP/JSON. O acesso ao PostgreSQL será intermediado pelo backend.

O frontend não deverá possuir credenciais privilegiadas nem acessar diretamente o banco de produção.

### 5.1. Autorização

O backend será responsável por verificar as permissões necessárias para cada operação.

A autorização deverá ser aplicada no servidor, independentemente de controles de interface no frontend.

Ocultar páginas, botões ou elementos visuais não constitui proteção suficiente para informações restritas ou privadas.

As permissões deverão considerar as classes de dados e os papéis definidos pelo projeto.

### 5.2. Permissões do banco e RLS

As permissões SQL deverão ser definidas de maneira compatível com as responsabilidades de cada conexão e serviço.

O uso de Row Level Security (RLS) não será introduzido indiscriminadamente no MVP.

Embora possa constituir uma camada adicional de proteção, sua adoção deverá ser avaliada conforme a arquitetura e as necessidades reais de acesso aos dados.

Como o acesso ao banco será inicialmente intermediado pelo backend, a prioridade será estabelecer controles adequados na aplicação e permissões SQL bem definidas.

RLS poderá ser reconsiderado quando houver necessidade de acesso direto por outros serviços, usuários ou componentes.

### 5.3. Segredos e credenciais

Credenciais e configurações privadas deverão ser fornecidas por variáveis de ambiente ou mecanismos apropriados de gerenciamento de segredos.

O repositório deverá conter apenas arquivos de exemplo, como `.env.example`, sem valores reais.

Não deverão ser versionados:

- Senhas;
- Tokens;
- Chaves privadas;
- Credenciais de banco de dados;
- Chaves administrativas de provedores;
- Arquivos de configuração contendo informações sensíveis.

Caso uma credencial seja exposta acidentalmente, deverá ser revogada ou substituída, avaliando também o histórico do repositório e os possíveis impactos.

### 5.4. Dados e arquivos

O sistema deverá distinguir dados públicos, restritos e privados.

O backend deverá verificar autorização em todas as operações que envolvam dados restritos ou privados.

Arquivos privados não deverão ser disponibilizados por URLs públicas permanentes sem controle de acesso.

Quando forem utilizadas URLs assinadas, sua validade deverá ser limitada.

Uploads deverão validar tipo real do arquivo, MIME, extensão e tamanho, além de utilizar identificadores internos adequados.

Logs não deverão registrar senhas, tokens ou dados pessoais desnecessários.

Operações administrativas relevantes deverão ser auditáveis.

---

## 6. Backups e restauração

A preservação dos dados é uma responsabilidade central do portal.

A existência de uma cópia no provedor principal não é suficiente para garantir recuperação diante de falhas, exclusões acidentais ou problemas com o serviço.

Banco de dados e arquivos armazenados deverão possuir estratégias de backup independentes.

### 6.1. Estratégia inicial

A estratégia deverá utilizar como referência a regra 3-2-1:

- Três cópias dos dados;
- Duas formas ou meios distintos de armazenamento;
- Uma cópia em localização independente.

A proposta inicial é manter os dados de produção no provedor principal, cópias automatizadas em um segundo provedor e exportações periódicas sob controle institucional.

As frequências de referência serão:

| Operação | Frequência |
|---|---|
| Backup do banco de dados | Diário |
| Cópia de arquivos novos ou alterados | Após alterações, com sincronização diária |
| Exportação geral do acervo | Mensal |
| Teste de restauração | Trimestral |

Essas frequências poderão ser ajustadas conforme a quantidade de conteúdo, a criticidade do serviço, os custos e a capacidade operacional da equipe.

### 6.2. Banco de dados e armazenamento

O backup do PostgreSQL não deverá ser considerado automaticamente um backup dos arquivos mantidos no Object Storage.

A estratégia deverá contemplar explicitamente:

- Banco de dados e seus registros;
- Arquivos originais;
- Metadados e referências aos arquivos;
- Histórico de versões;
- Informações necessárias à reconstrução do acervo.

A integridade dos arquivos deverá poder ser verificada por hashes, como SHA-256, conforme a implementação prevista para o sistema.

### 6.3. Restauração

Os procedimentos de restauração deverão ser documentados e testados periodicamente.

Os testes deverão verificar se os dados e arquivos podem ser efetivamente recuperados e se suas relações permanecem consistentes.

Não basta verificar que os arquivos de backup existem ou que a operação de cópia foi concluída sem erros.

A documentação deverá registrar, conforme a implementação amadurecer:

- Onde as cópias são armazenadas;
- Como acessá-las;
- Como restaurar o banco;
- Como recuperar os arquivos;
- Como verificar a integridade;
- Quais configurações são necessárias para reconstruir o serviço.

### 6.4. Transparência e acesso aos backups

A preservação do acervo deverá ser transparente para a comunidade.

Entretanto, os backups integrais não deverão ser públicos indiscriminadamente, pois podem conter dados restritos ou privados, credenciais, registros administrativos e informações pessoais.

A política deverá distinguir:

**Backups integrais**

Acesso restrito aos administradores autorizados, com proteção adequada e armazenamento independente.

**Cópias públicas do acervo**

Documentos e informações que já sejam públicos poderão ser disponibilizados em formatos abertos e exportáveis, permitindo consulta, preservação e migração independente do portal.

**Informações sobre preservação**

Sempre que possível, deverão ser divulgadas informações sobre a política de backups, a frequência das cópias, a realização de testes de restauração e a integridade geral do acervo, sem expor dados sensíveis ou comprometer a segurança.

### 6.5. Responsabilidades

A manutenção dos backups e dos procedimentos de restauração deverá permanecer sob responsabilidade institucional.

Os administradores autorizados deverão garantir que as cópias continuem sendo realizadas, que os testes de restauração ocorram e que as responsabilidades sejam transferidas entre gestões.

A operação não deverá depender exclusivamente da conta ou do conhecimento de uma única pessoa.

---

## 7. Continuidade e transição entre gestões

A infraestrutura do portal deverá ser mantida como patrimônio institucional do DAAK, e não como recurso particular de uma gestão ou integrante.

A transição entre gestões deverá contemplar:

- Transferência dos acessos administrativos;
- Revisão dos responsáveis e das permissões;
- Verificação dos serviços e contas institucionais;
- Transferência segura das credenciais e mecanismos de recuperação;
- Apresentação da infraestrutura e dos procedimentos operacionais;
- Disponibilização da documentação técnica atualizada;
- Verificação dos backups e dos procedimentos de restauração;
- Registro de custos recorrentes e compromissos com provedores.

A gestão que encerra seu mandato deverá fornecer as condições necessárias para que a gestão seguinte consiga administrar e manter o portal.

Sempre que possível, a transição deverá ocorrer com participação dos responsáveis técnicos anteriores e dos novos responsáveis, evitando interrupções e perda de conhecimento.

---

## 8. Organização e manutenção deste documento

Este documento possui caráter preliminar e deverá ser atualizado conforme as decisões técnicas e institucionais forem consolidadas.

A documentação operacional deverá permanecer inicialmente em espaço privado, separado do repositório público.

Informações gerais e procedimentos que possam beneficiar colaboradores externos poderão ser incorporados posteriormente à documentação pública, conforme avaliação da equipe.

Credenciais, tokens, chaves privadas, dados pessoais e outros conteúdos sensíveis nunca deverão ser incluídos na documentação versionada publicamente.

A organização definitiva dos documentos do projeto ainda poderá ser revista. As informações aqui reunidas poderão ser mantidas neste arquivo, distribuídas entre outros documentos existentes ou reorganizadas conforme a estrutura documental amadurecer.

O objetivo é manter uma documentação acessível, suficiente e sustentável, evitando tanto a concentração excessiva de informações quanto a fragmentação desnecessária em muitos arquivos.

