# Acessibilidade

## 1. Compromisso

A acessibilidade é um princípio fundamental do Portal de Informações do Diretório Acadêmico.

O portal pretende centralizar e disponibilizar informações de interesse da comunidade acadêmica. Para cumprir essa finalidade, seu conteúdo e suas funcionalidades devem poder ser utilizados pelo maior número possível de pessoas, independentemente de suas capacidades, condições ou tecnologias de acesso.

A acessibilidade não deverá ser tratada como uma melhoria opcional ou uma etapa isolada do desenvolvimento. Deverá ser considerada desde a concepção das funcionalidades, durante a implementação e ao longo da manutenção do sistema.

## 2. Referência de acessibilidade

O desenvolvimento deverá utilizar como referência as **Web Content Accessibility Guidelines (WCAG) 2.2**, publicadas pelo World Wide Web Consortium (W3C).

Como objetivo inicial, o projeto buscará atender ao **nível de conformidade AA**.

As WCAG organizam os requisitos de acessibilidade em quatro princípios:

- **Perceptível:** informações e componentes da interface devem poder ser percebidos pelos usuários.
- **Operável:** componentes e navegação devem poder ser utilizados por diferentes formas de interação.
- **Compreensível:** informações e funcionamento da interface devem ser compreensíveis.
- **Robusto:** o conteúdo deve ser interpretável por diferentes navegadores e tecnologias assistivas.

A adoção dessa referência não representa uma declaração de que o portal já atende aos critérios de conformidade. O atendimento deverá ser avaliado durante o desenvolvimento e após alterações relevantes.

Referência: https://www.w3.org/TR/WCAG22/

## 3. Diretrizes gerais

### 3.1. Estrutura e conteúdo

- Utilizar HTML semântico e elementos adequados à finalidade de cada conteúdo.
- Organizar páginas com títulos e cabeçalhos hierárquicos.
- Utilizar textos de links que descrevam seu destino ou finalidade.
- Fornecer alternativas textuais adequadas para imagens informativas.
- Evitar transmitir informações exclusivamente por cores, formas ou posicionamento visual.
- Identificar corretamente o idioma principal das páginas e de trechos em outros idiomas.
- Escrever conteúdos de maneira clara, organizada e compreensível.
- Utilizar tabelas somente quando houver relações tabulares reais, com cabeçalhos identificados corretamente.

### 3.2. Navegação e interação

- Permitir a utilização de todas as funcionalidades por teclado.
- Garantir que a ordem de navegação seja lógica e previsível.
- Manter indicadores de foco visíveis.
- Evitar elementos interativos inacessíveis por tecnologias assistivas.
- Identificar corretamente botões, campos, links e controles.
- Fornecer instruções e mensagens de erro compreensíveis nos formulários.
- Evitar interações que dependam exclusivamente de movimentos precisos, gestos complexos ou dispositivos específicos.
- Oferecer mecanismos para ignorar blocos repetitivos de navegação, quando aplicável.

### 3.3. Apresentação visual

- Garantir contraste suficiente entre textos, elementos visuais e seus fundos.
- Não utilizar apenas cores para diferenciar estados, categorias ou informações.
- Permitir ampliação de texto sem perda de conteúdo ou funcionalidade.
- Garantir que o conteúdo se reorganize adequadamente em diferentes tamanhos de tela.
- Evitar animações, efeitos e movimentos desnecessários.
- Respeitar as preferências do usuário por redução de movimento, quando aplicável.
- Evitar elementos que pisquem ou possam provocar desconforto ou riscos a pessoas fotossensíveis.

### 3.4. Tecnologias assistivas

- Utilizar corretamente elementos semânticos e atributos de acessibilidade.
- Garantir que informações e estados dinâmicos relevantes sejam comunicados a tecnologias assistivas.
- Evitar utilizar ARIA quando elementos HTML nativos já atenderem à necessidade.
- Não substituir elementos nativos por componentes personalizados sem uma justificativa concreta.
- Verificar a navegação e a compreensão das interfaces com leitores de tela.

### 3.5. Documentos e materiais publicados

O compromisso com a acessibilidade também se aplica ao conteúdo disponibilizado pelo portal, e não somente à interface.

Sempre que possível:

- Publicar documentos em formatos acessíveis.
- Preferir documentos com texto selecionável e estrutura semântica.
- Evitar documentos compostos exclusivamente por imagens sem alternativa textual.
- Garantir que arquivos PDF possuam estrutura e ordem de leitura adequadas.
- Fornecer descrições para imagens, gráficos e diagramas relevantes.
- Disponibilizar legendas e transcrições para conteúdos audiovisuais, conforme aplicável.
- Quando um documento original não puder ser disponibilizado em formato acessível, procurar oferecer uma alternativa acessível com as mesmas informações essenciais.

A equipe deverá considerar a acessibilidade dos materiais recebidos de fontes externas, sem apresentar como acessível um documento que não tenha sido avaliado.

## 4. Desenvolvimento e manutenção

A acessibilidade deverá ser considerada em todas as etapas do desenvolvimento.

### 4.1. Durante a implementação

- Considerar acessibilidade ao projetar páginas, componentes e fluxos de interação.
- Preferir componentes nativos e soluções conhecidas por seu suporte a acessibilidade.
- Evitar introduzir barreiras em componentes reutilizáveis.
- Considerar navegação por teclado, foco e tecnologias assistivas ao implementar interações.
- Revisar a acessibilidade de componentes compartilhados antes de reutilizá-los em diferentes páginas.

### 4.2. Durante as revisões

Alterações de interface e funcionalidades deverão considerar possíveis impactos sobre a acessibilidade.

Quando pertinente, Pull Requests deverão informar:

- Quais elementos de interface foram alterados;
- Como funciona a navegação por teclado;
- Se houve mudanças em foco, formulários ou componentes interativos;
- Quais verificações de acessibilidade foram realizadas;
- Se existem limitações conhecidas ou pendências.

### 4.3. Avaliação e testes

A avaliação deverá combinar ferramentas automatizadas e verificações manuais.

Entre as verificações desejáveis estão:

- Navegação completa por teclado;
- Visibilidade e ordem do foco;
- Contraste de textos e elementos visuais;
- Ampliação de conteúdo e reorganização em telas menores;
- Uso de leitores de tela;
- Identificação e compreensão de formulários e mensagens de erro;
- Funcionamento de componentes interativos;
- Estrutura semântica das páginas;
- Acessibilidade dos documentos publicados.

Ferramentas automatizadas poderão auxiliar na identificação de problemas, mas não serão consideradas suficientes para comprovar conformidade.

Referência: https://www.w3.org/WAI/test-evaluate/

## 5. Relato de problemas de acessibilidade

Problemas de acessibilidade poderão ser comunicados por meio das Issues do projeto, quando disponíveis.

Ao relatar um problema, é útil informar:

- Página ou funcionalidade afetada;
- Descrição da barreira encontrada;
- Comportamento esperado;
- Navegador e dispositivo utilizados, quando relevante;
- Tecnologia assistiva utilizada, quando aplicável;
- Etapas necessárias para reproduzir o problema.

Não é necessário identificar uma deficiência ou fornecer informações pessoais para relatar uma barreira de acessibilidade.

A equipe deverá avaliar os relatos e priorizar correções considerando o impacto sobre o acesso e a utilização do portal.

## 6. Evolução do compromisso

A acessibilidade é um processo contínuo.

As diretrizes deste documento poderão ser ampliadas conforme a equipe adquirir experiência, receber contribuições e identificar necessidades da comunidade.

O projeto deverá buscar melhorar continuamente suas práticas, documentar limitações conhecidas e evitar que novas funcionalidades introduzam barreiras já corrigidas em outras partes do sistema.

## 7. Referências

- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/)
- [WAI — Evaluating Web Accessibility](https://www.w3.org/WAI/test-evaluate/)
- [WAI — Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)
- [WAI — Accessibility Fundamentals](https://www.w3.org/WAI/fundamentals/)

