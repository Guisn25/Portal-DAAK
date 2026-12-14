# Portal de Informações do Diretório Acadêmico

> **Projeto:** Portal de Informações do Diretório Acadêmico da UNIFESP
> --- ICT\
> **Documento:** Síntese conceitual e referência funcional\
> **Versão desta síntese:** 1.0\
> **Base:** Documento de concepção, versão 0.2 --- 12 de dezembro de
> 2026\
> **Meta inicial de lançamento:** 1º de março de 2027\
> **Documento complementar:** Documento técnico do projeto

------------------------------------------------------------------------

## 1. Finalidade

Este documento apresenta uma versão resumida e de consulta rápida da
concepção do Portal de Informações do Diretório Acadêmico da UNIFESP ---
ICT.

Seu propósito é registrar **o que o portal pretende ser, a quem deve
atender, quais necessidades procura resolver, quais funcionalidades
contempla e como deverá evoluir**.

É uma síntese do documento de concepção completo, não uma especificação
independente nem uma substituição automática daquele documento. Em caso
de divergência ou necessidade de maior detalhamento, deve-se consultar a
versão completa.

As decisões sobre arquitetura, tecnologias, organização do código,
infraestrutura e implementação pertencem ao documento técnico.

## 2. Visão do projeto

O portal será uma plataforma digital para centralizar, organizar e
disponibilizar informações e serviços de interesse da comunidade
acadêmica do Instituto de Ciência e Tecnologia da UNIFESP.

Mais do que um site de divulgação, pretende constituir uma
**infraestrutura permanente de informação, comunicação, transparência e
apoio à vida universitária**, preservada entre diferentes gestões do
Diretório Acadêmico.

Deverá reunir, gradualmente:

-   Comunicados, notícias e atualizações;
-   Documentos e informações institucionais;
-   Pautas, resumos, atas e registros de decisões;
-   Informações sobre a representação estudantil;
-   Guias e materiais de referência;
-   Ferramentas de apoio à vida acadêmica;
-   Serviços e espaços de participação da comunidade.

O projeto deverá utilizar código aberto e poderá, futuramente, ser
adaptado por outros Diretórios Acadêmicos, Centros Acadêmicos, DCEs e
organizações estudantis.

### 2.1. Objetivos

1.  Centralizar informações atualmente dispersas entre canais,
    documentos e fontes.
2.  Facilitar o acesso dos estudantes a informações relevantes da
    universidade.
3.  Ampliar a transparência institucional e da representação estudantil.
4.  Melhorar a comunicação entre o DA e a comunidade acadêmica.
5.  Preservar uma memória institucional acessível entre diferentes
    gestões.
6.  Oferecer ferramentas de apoio à vida acadêmica.
7.  Criar canais de participação e acompanhamento de demandas.
8.  Desenvolver uma plataforma evolutiva e potencialmente reutilizável
    por outras organizações estudantis.

## 3. Público e acesso

O público inicial compreende os estudantes dos cursos atendidos pelo DA:

-   Bacharelado Interdisciplinar em Ciência e Tecnologia (BICT/BCT);
-   Ciência da Computação;
-   Biotecnologia;
-   Matemática Computacional;
-   Engenharia da Computação;
-   Engenharia de Materiais;
-   Engenharia Biomédica.

O portal também deverá atender outros integrantes da comunidade
acadêmica e pessoas interessadas nas atividades públicas do instituto.

**O conteúdo público não deverá exigir cadastro ou vínculo
institucional.** Ex-alunos, futuros estudantes, familiares,
pesquisadores e visitantes também deverão poder consultá-lo.

Funcionalidades futuras poderão ser destinadas a estudantes ou grupos
específicos, desde que a restrição seja necessária e proporcional à
natureza da informação.

## 4. Princípios orientadores

As decisões sobre o portal e sua evolução deverão respeitar os seguintes
princípios:

-   **Centralização:** o portal será a fonte primária e permanente das
    informações publicadas pelo DA. Outros canais deverão priorizar a
    divulgação e o direcionamento para o conteúdo original, evitando
    repositórios paralelos.
-   **Transparência e identificação das fontes:** deverá ficar claro se
    uma informação é oficial da universidade, produzida pelo DA,
    fornecida pela comunidade ou proveniente de terceiros. Resumos do DA
    não deverão ser confundidos com atas oficiais.
-   **Acessibilidade:** informações públicas deverão ser fáceis de
    consultar, em dispositivos móveis e por pessoas que utilizem
    tecnologias assistivas.
-   **Continuidade institucional:** o portal deverá sobreviver às
    mudanças de gestão, com preservação do acervo, documentação e
    transferência de responsabilidades.
-   **Independência e autonomia:** integrações com a UNIFESP poderão
    ampliar os serviços, mas não deverão ser condição indispensável para
    a existência do portal público.
-   **Evolução gradual:** funcionalidades deverão ser priorizadas
    conforme sua utilidade, viabilidade e capacidade de manutenção.
-   **Privacidade e proporcionalidade:** deverão ser coletados apenas os
    dados necessários, com acesso compatível com sua finalidade e
    natureza.

## 5. Organização funcional

A divisão abaixo representa os módulos conceituais do produto. Não
determina uma separação técnica entre aplicações ou serviços.

### 5.1. Transparência e documentação

Reunir documentos e informações institucionais, como:

-   Atas, pautas, resoluções e portarias;
-   Documentos de conselhos e colegiados;
-   Calendários, decisões e deliberações;
-   Documentos e prestações de contas do próprio DA.

Entre as instâncias de interesse estão CAMGRAD, Congregação, CONSU e
outras instâncias universitárias. Sempre que possível, deverão ser
disponibilizadas as fontes e os documentos originais, distinguindo-os de
resumos elaborados pelo DA.

### 5.2. Informações e comunicados

Publicar notícias, comunicados do DA, resumos de acontecimentos,
eventos, alterações acadêmicas, oportunidades e outras atualizações de
interesse estudantil.

As publicações deverão ter endereços permanentes, para que possam ser
compartilhadas e consultadas posteriormente.

### 5.3. Achados e perdidos

Poderá evoluir para um inventário de objetos encontrados e procurados,
com descrições, fotografias, local, data e situação de recuperação.

Inicialmente, o serviço poderá funcionar por meio de publicações
convencionais. Um módulo próprio deverá considerar a privacidade de quem
perdeu ou encontrou o objeto e evitar a exposição de informações
pessoais.

### 5.4. Participação estudantil

Poderá reunir denúncias, reclamações, sugestões, propostas,
solicitações, consultas e acompanhamento de demandas.

Deverá distinguir manifestações públicas, privadas e eventualmente
anônimas. **O recebimento de informações sensíveis depende de avaliação
específica** de privacidade, segurança, controle de acesso, retenção,
responsabilidades e procedimentos de tratamento. Esse módulo não faz
parte do MVP.

### 5.5. Representação estudantil

Apresentar a estrutura do DA, suas coordenadorias e responsáveis,
representantes discentes, conselhos, comissões, colegiados, contatos,
canais de participação, assembleias e processos eleitorais.

O objetivo é tornar compreensível como funciona a representação
estudantil, quem participa dela e como os estudantes podem se envolver.

### 5.6. Base de conhecimento

Organizar materiais de consulta recorrente, como guias, tutoriais,
direitos e deveres, procedimentos acadêmicos, assistência estudantil,
perguntas frequentes e informações sobre serviços, infraestrutura e
sistemas da universidade.

Esses materiais deverão ser revistos quando os procedimentos ou as
informações mudarem.

### 5.7. Área do estudante --- evolução futura

Poderá oferecer, mediante autenticação e autorização adequadas:

-   Perfil e informações de vínculo, quando disponíveis e autorizadas;
-   Ferramentas de organização acadêmica, como montador de grade,
    consulta de disciplinas e verificação de conflitos de horários;
-   Organização pessoal de certificados e comprovantes;
-   Informações destinadas a estudantes, cursos ou grupos específicos.

O portal não deverá substituir os sistemas oficiais da universidade. Um
montador de grade não será um sistema oficial de matrícula; organizar
certificados não significará reconhecimento institucional de horas.
Integrações com dados acadêmicos dependerão de autorização e
disponibilidade de serviços apropriados.

## 6. Comunicação e adoção

O portal deverá ser o **canal primário e permanente** de informação do
DA. WhatsApp, Instagram e outros meios deverão atuar principalmente como
canais de distribuição e divulgação, direcionando para a publicação
original.

A comunicação deverá considerar três modalidades:

-   **Publicações ordinárias:** conteúdos que podem ser consultados no
    ritmo de cada estudante, como atas, resumos, notícias, eventos e
    documentos.
-   **Divulgação direcionada:** assuntos que merecem alcançar um público
    maior, mas não exigem resposta emergencial, como assembleias,
    mudanças de procedimentos e oportunidades.
-   **Comunicação urgente:** informações que exigem conhecimento rápido
    e amplo. Nesses casos, a divulgação deverá ocorrer simultaneamente
    pelos canais disponíveis, sem depender do acesso espontâneo ao
    portal.

Durante a implantação, recomenda-se divulgar publicações relevantes
também nos grupos de WhatsApp e demais canais utilizados pelos
estudantes. As mensagens deverão apresentar o assunto, um breve resumo e
o link para o portal. A redução da divulgação externa deverá acompanhar
a adesão efetiva dos estudantes, não uma data arbitrária.

## 7. MVP: boletim informativo

O lançamento inicial deverá priorizar um **portal público de publicações
continuamente atualizado, acompanhado de edições periódicas que compilem
as principais informações divulgadas**.

### 7.1. Funcionalidades essenciais

-   Página inicial com publicações recentes, comunicados importantes,
    edições e categorias;
-   Criação e edição de publicações, com título, conteúdo, categoria,
    responsável, data, links, anexos e estado;
-   Edições periódicas, com periodicidade ainda a definir;
-   Associação de publicações existentes às edições, sem duplicar seu
    conteúdo;
-   Organização e consulta por categoria e período;
-   Histórico e arquivo de publicações;
-   Painel administrativo com autenticação;
-   Inclusão de links e documentos;
-   URLs permanentes para publicações e edições.

### 7.2. Funcionalidades desejáveis

Se houver capacidade de desenvolvimento, poderão ser incluídos:

-   Pesquisa por palavras-chave;
-   Filtros adicionais;
-   Agendamento de publicações;
-   Histórico de alterações;
-   Associação entre publicações relacionadas;
-   RSS.

### 7.3. Fora do escopo do MVP

Não são requisitos para o lançamento inicial:

-   Sistema próprio de denúncias ou acompanhamento de solicitações;
-   Inventário completo de achados e perdidos;
-   Notificações automatizadas;
-   Integrações automatizadas com WhatsApp ou Instagram;
-   Cadastro ou autenticação de estudantes;
-   Área pessoal;
-   Montador de grade;
-   Armazenamento pessoal de certificados;
-   Aplicativo móvel próprio;
-   Integrações complexas com sistemas institucionais.

## 8. Publicações e preservação do histórico

A publicação será a unidade básica de informação do portal. Poderá
representar um comunicado, notícia, resumo de reunião, aviso, evento ou
atualização.

Cada publicação deverá permitir identificar, conforme aplicável:

-   Título e conteúdo;
-   Categoria;
-   Autor ou setor responsável;
-   Data de criação e data de publicação;
-   Data do acontecimento;
-   Origem e natureza da informação;
-   Links e anexos;
-   Estado da publicação.

É importante distinguir a data de publicação da data do acontecimento: o
resumo de uma reunião, por exemplo, pode ser publicado depois que ela
ocorreu.

Publicações relacionadas deverão poder ser associadas. Uma reunião
poderá ter uma publicação de pauta, outra com o resumo das discussões e
outra com a ata oficial.

O histórico deverá ser preservado como padrão. Entre os estados
possíveis estão rascunho, publicado, atualizado, retirado de circulação
e arquivado. Correções relevantes não deverão apagar silenciosamente o
histórico.

A retirada de circulação deverá ser preferida à exclusão definitiva
quando for suficiente. A exclusão poderá ser necessária em situações
envolvendo privacidade, dados pessoais indevidos, obrigações legais ou
outros motivos justificados. Preservar a memória institucional não
significa manter publicamente, de forma indefinida, qualquer dado
pessoal inserido no sistema.

## 9. Acesso e integração institucional

O portal deverá distinguir três níveis de acesso:

-   **Público:** disponível a qualquer pessoa, sem login --- por
    exemplo, notícias, comunicados públicos, documentos públicos, guias
    e informações sobre representação.
-   **Restrito:** destinado a grupos autorizados --- por exemplo,
    estudantes, determinado curso ou representantes discentes.
-   **Privado:** referente a informações individuais --- por exemplo,
    certificados, documentos pessoais, preferências e solicitações.

Não se deverá restringir uma informação pública apenas porque existe a
possibilidade técnica de exigir login.

Em futuras integrações, será necessário distinguir:

-   **Autenticação:** confirmar que a pessoa controla determinada
    identidade;
-   **Verificação de vínculo:** determinar se possui vínculo
    institucional e qual é sua categoria;
-   **Obtenção de atributos:** receber informações autorizadas, como
    nome, curso ou situação acadêmica.

A confirmação de um e-mail institucional, por si só, não comprova
vínculo acadêmico ativo nem fornece acesso a dados acadêmicos.

Possibilidades a investigar incluem verificação de e-mail institucional,
autenticação institucional (SSO) e integrações mais abrangentes com
serviços da universidade. O portal não deverá solicitar ou armazenar a
senha institucional. Qualquer integração, acesso a APIs, hospedagem ou
uso de infraestrutura da UNIFESP dependerá de disponibilidade e
autorização específicas. A autorização para autenticação não implica
autorização para hospedagem ou consulta a dados acadêmicos.

A integração institucional é desejável para funcionalidades futuras, mas
não deverá ser pressuposto para o funcionamento do conteúdo público. As
possibilidades e restrições deverão ser confirmadas com a STI e os
responsáveis institucionais pertinentes.

## 10. Código aberto, privacidade e responsabilidades

### 10.1. Código aberto e operação

O código-fonte deverá ser disponibilizado publicamente, com
documentação, testes, dados fictícios e orientações para contribuições.
Contribuições deverão passar por revisão antes de serem incorporadas.
Também deverão existir procedimentos para comunicação responsável de
vulnerabilidades.

A abertura do código não significa tornar públicas a infraestrutura de
produção, credenciais, contas administrativas, backups ou informações
restritas. Devem permanecer separados:

1.  **Desenvolvimento:** código, documentação, testes e dados fictícios;
2.  **Operação institucional:** infraestrutura, banco de dados,
    credenciais e backups;
3.  **Informações restritas:** dados pessoais, denúncias, relatos
    confidenciais e documentos privados.

A licença de software permanece a escolher. MIT, Apache 2.0, GPL-3.0 e
AGPL-3.0 são alternativas a avaliar conforme os objetivos de
reutilização e compartilhamento.

### 10.2. Privacidade e responsabilidades

O projeto deverá considerar a legislação aplicável, incluindo a LGPD, e
definir as responsabilidades do DA e de eventuais parceiros.

Deverá ser possível identificar quais dados são coletados, por que são
necessários, quem pode acessá-los, por quanto tempo são mantidos, como
podem ser corrigidos ou excluídos e como incidentes serão tratados.

Funcionalidades que recebam informações sensíveis, especialmente
denúncias e reclamações, exigem avaliação específica antes de sua
implementação. Até que existam procedimentos adequados, demandas só
deverão ser divulgadas em publicações convencionais quando houver
autorização e tratamento apropriado de informações pessoais.

## 11. Continuidade e governança

O portal deverá ser uma infraestrutura permanente do DA, não um projeto
limitado a uma gestão.

Para isso, são diretrizes:

-   Manter domínio e contas de infraestrutura sob controle institucional
    do DA, quando possível;
-   Evitar que a administração dependa de uma única pessoa;
-   Manter pelo menos dois responsáveis autorizados;
-   Documentar decisões, procedimentos e responsabilidades;
-   Preservar o histórico de publicações;
-   Planejar a transferência de acessos, administração e conhecimento
    entre gestões;
-   Conhecer e assumir institucionalmente os custos recorrentes.

## 12. Evolução planejada

As etapas indicam uma direção de evolução, não prazos rígidos nem
compromisso de implementar todos os módulos.

  -----------------------------------------------------------------------
  Etapa                   Foco                    Possíveis entregas
  ----------------------- ----------------------- -----------------------
  **1. MVP público**      Boletim informativo     Publicações,
                                                  categorias, edições,
                                                  painel administrativo,
                                                  links e anexos,
                                                  histórico, URLs
                                                  permanentes,
                                                  hospedagem, segurança
                                                  básica e documentação.
                                                  Meta inicial:
                                                  1º/03/2027.

  **2. Consolidação**     Melhorar consulta e     Busca, filtros,
                          operação                histórico detalhado,
                                                  agendamento, RSS,
                                                  acessibilidade,
                                                  organização do acervo e
                                                  processos editoriais.

  **3. Área estudantil**  Acesso autenticado      Autenticação, perfis,
                                                  verificação de vínculo,
                                                  permissões e
                                                  informações restritas,
                                                  conforme viabilidade e
                                                  autorização
                                                  institucional.

  **4. Ferramentas        Apoio individual        Montador de grade,
  acadêmicas**                                    catálogo de
                                                  disciplinas,
                                                  organização de
                                                  certificados e
                                                  armazenamento privado.

  **5. Participação e     Relação com a           Achados e perdidos
  serviços**              comunidade              estruturado,
                                                  solicitações,
                                                  consultas,
                                                  acompanhamento de
                                                  demandas e mecanismos
                                                  de denúncia após
                                                  avaliação específica.

  **6. Integrações e      Ampliação institucional APIs autorizadas,
  reutilização**                                  integrações acadêmicas,
                                                  cooperação com setores
                                                  da universidade e
                                                  adaptação para outras
                                                  organizações
                                                  estudantis.
  -----------------------------------------------------------------------

## 13. Critérios para decisões futuras

A inclusão e priorização de funcionalidades deverão considerar:

1.  Necessidade demonstrada pela comunidade;
2.  Benefício concreto para os estudantes;
3.  Compatibilidade com os princípios do projeto;
4.  Esforço de implementação;
5.  Complexidade de manutenção;
6.  Riscos de privacidade e segurança;
7.  Dependência de serviços ou autorizações externas;
8.  Possibilidade de evolução futura.

Uma ideia interessante não precisa ser implementada imediatamente. O
projeto deverá evitar tanto funcionalidades complexas e prematuras
quanto limitações artificiais a ideias que possam trazer valor real.

## 14. Situação e pontos pendentes

A concepção geral e a direção do MVP estão estabelecidas no documento de
referência, mas alguns aspectos ainda precisam ser definidos ou
validados:

-   Validar prioridades com os estudantes;
-   Definir a periodicidade das edições;
-   Definir responsáveis e processos editoriais;
-   Estabelecer regras institucionais de administração e continuidade;
-   Avaliar a integração com a identidade institucional;
-   Definir políticas para informações restritas e privadas;
-   Priorizar os módulos posteriores ao MVP;
-   Escolher a licença do código aberto.

Esses pontos não devem ser tratados como decisões concluídas até que
sejam efetivamente definidos.

## 15. Relação entre os documentos do projeto

Este documento resume a concepção e serve como referência rápida para
discussões sobre finalidade, público, princípios, funcionalidades e
prioridades.

O **documento conceitual completo** permanece como referência detalhada
para o produto. O **documento técnico** traduz as necessidades e
decisões conceituais em arquitetura, tecnologias, implementação,
infraestrutura, segurança e manutenção.

Em caso de dúvida:

-   Sobre **o que o portal deve oferecer e por quê**, consultar o
    documento conceitual;
-   Sobre **como o portal será implementado e mantido**, consultar o
    documento técnico.

------------------------------------------------------------------------

> **Princípio orientador:** construir uma plataforma aberta, acessível e
> sustentável que centralize informações, fortaleça a transparência e a
> participação estudantil e evolua para oferecer serviços de apoio à
> vida universitária, preservando sua autonomia e continuidade entre
> diferentes gestões.
