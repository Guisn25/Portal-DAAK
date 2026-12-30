# Política de Segurança

## Comunicação responsável de vulnerabilidades

O projeto Portal de Informações do Diretório Acadêmico da UNIFESP — ICT busca manter uma aplicação segura, confiável e sustentável, protegendo os usuários, as informações e a infraestrutura utilizada pelo sistema.

Esta página apresenta orientações para comunicar vulnerabilidades de segurança identificadas no Portal ou em seus componentes.

## 1. Como comunicar uma vulnerabilidade

Caso identifique uma possível vulnerabilidade, solicitamos que ela seja comunicada **privadamente à equipe responsável pelo projeto**, evitando sua divulgação pública antes que possa ser avaliada e, quando necessário, corrigida.

**Canal privado para comunicação:** [A DEFINIR]

O canal deverá ser utilizado exclusivamente para relatos relacionados à segurança do Portal.

Não utilize Issues, Pull Requests ou outros espaços públicos do repositório para divulgar detalhes de vulnerabilidades ainda não corrigidas.

## 2. Informações úteis para o relato

Sempre que possível, inclua:

- Descrição da vulnerabilidade identificada;
- Componente, funcionalidade ou endereço afetado;
- Condições necessárias para reproduzir o problema;
- Etapas mínimas para demonstrar seu funcionamento;
- Impactos potenciais sobre a segurança, disponibilidade ou integridade do sistema;
- Capturas de tela, registros ou outras evidências, quando apropriado;
- Eventuais sugestões de correção.

Não é necessário conhecer a causa técnica exata ou apresentar uma solução para comunicar um problema.

Relatos incompletos também poderão ser encaminhados para avaliação.

## 3. Orientações durante a identificação

A investigação de possíveis vulnerabilidades deverá respeitar a segurança e a privacidade dos usuários e a disponibilidade do serviço.

Solicitamos que não sejam realizadas atividades como:

- Acessar, copiar, modificar ou divulgar dados de terceiros;
- Alterar ou excluir informações de produção;
- Interromper ou prejudicar o funcionamento do Portal;
- Realizar testes que possam afetar outros usuários;
- Explorar uma vulnerabilidade além do necessário para demonstrar sua existência;
- Divulgar publicamente credenciais, dados pessoais ou informações confidenciais encontradas durante a investigação.

Caso a identificação de um problema envolva acidentalmente informações privadas, interrompa a investigação e não compartilhe essas informações além do necessário para comunicar o incidente.

## 4. Tratamento dos relatos

As comunicações recebidas deverão ser avaliadas pela equipe responsável pelo desenvolvimento e pela manutenção do Portal.

Sempre que possível, o tratamento deverá compreender:

1. Recebimento e análise inicial do relato;
2. Verificação da existência e da natureza do problema;
3. Avaliação de seus possíveis impactos;
4. Definição e implementação de medidas corretivas;
5. Verificação da correção;
6. Comunicação ao responsável pelo relato, quando houver possibilidade de contato;
7. Divulgação responsável das informações sobre a vulnerabilidade, quando apropriado.

O acesso aos relatos deverá ser restrito às pessoas autorizadas que necessitem dessas informações para investigar e corrigir o problema.

A equipe deverá evitar a exposição desnecessária de informações pessoais, credenciais e detalhes que possam facilitar a exploração da vulnerabilidade.

## 5. Divulgação responsável

Solicitamos que detalhes de vulnerabilidades ainda não corrigidas não sejam divulgados publicamente sem uma oportunidade razoável para avaliação e tratamento pela equipe responsável.

Após a correção, a divulgação poderá ocorrer de maneira coordenada, considerando os riscos envolvidos e a necessidade de informar os usuários e colaboradores.

Quando apropriado, poderão ser reconhecidas publicamente as contribuições de pessoas que comunicaram vulnerabilidades, desde que haja concordância e que isso não exponha informações que devam permanecer privadas.

## 6. Limitações

O projeto não oferece, neste momento, um programa formal de recompensas financeiras por vulnerabilidades identificadas.

A comunicação de uma vulnerabilidade não garante um prazo específico de correção, mas os relatos deverão ser tratados com atenção e prioridade proporcional à gravidade do problema.

A equipe procurará manter comunicação com quem realizou o relato sempre que houver informações de contato disponíveis e isso for possível.

## 7. Escopo

Esta política se aplica aos componentes do Portal de Informações do Diretório Acadêmico, incluindo:

- Código-fonte e funcionalidades da aplicação;
- Frontend e backend;
- APIs e mecanismos de autenticação e autorização;
- Dependências utilizadas pelo projeto;
- Banco de dados e armazenamento de arquivos;
- Infraestrutura e serviços diretamente utilizados para operar o Portal.

Problemas em serviços externos deverão ser avaliados considerando a responsabilidade do projeto sobre sua configuração e utilização. Vulnerabilidades pertencentes exclusivamente a serviços de terceiros poderão precisar ser comunicadas aos respectivos responsáveis.

Esta política não substitui as políticas de segurança dos provedores utilizados pelo projeto.

---

**Última atualização:** [DATA A DEFINIR]
