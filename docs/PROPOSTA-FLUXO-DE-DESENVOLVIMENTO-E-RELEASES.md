# Portal de Informações do Diretório Acadêmico

# Proposta de fluxo de desenvolvimento e releases

**Projeto:** Portal de Informações do Diretório Acadêmico da UNIFESP-ICT  
**Status:** Proposta para discussão e validação pela equipe  
**Base:** Discussões sobre colaboração, branches, integração contínua e versionamento  
**Localização provisória:** `docs/`

> Este documento reúne uma proposta de organização do desenvolvimento e da publicação de versões do Portal. Seu objetivo é servir de base para discussão e tomada de decisões pela equipe.
>
> As orientações aqui apresentadas ainda não constituem decisões consolidadas. Após a discussão, seu conteúdo poderá ser incorporado ao `ORGANIZACAO-DO-DESENVOLVIMENTO.md`, ao `CONTRIBUTING.md` ou a outros arquivos do repositório, conforme a finalidade de cada informação.

## 1. Objetivos

O fluxo de desenvolvimento deverá:

- Manter a branch de produção em estado funcional.
- Permitir desenvolvimento contínuo sem interferir diretamente na versão publicada.
- Facilitar a revisão e integração de contribuições.
- Permitir a validação de um conjunto de alterações antes de seu lançamento.
- Manter um histórico claro das versões publicadas.
- Evitar processos excessivamente burocráticos, especialmente durante o desenvolvimento inicial.
- Permitir a participação de colaboradores externos após a abertura do projeto à comunidade.

A organização deverá evoluir conforme as necessidades do projeto, sem introduzir estruturas ou procedimentos que não tragam benefícios concretos.

## 2. Estrutura de branches proposta

A estrutura recomendada utiliza duas branches permanentes e branches temporárias para tarefas e preparação de versões.

| Branch | Finalidade |
|---|---|
| `main` | Histórico das versões aprovadas e publicadas em produção. |
| `develop` | Integração contínua das alterações em desenvolvimento. |
| `feat/*` | Desenvolvimento de funcionalidades. |
| `fix/*` | Correções de problemas. |
| `docs/*` | Alterações na documentação. |
| `refactor/*` | Refatorações. |
| `release/x.y.z` | Preparação e estabilização de uma versão candidata. |
| `hotfix/*` | Correções urgentes de problemas encontrados em produção. |

As branches de trabalho deverão ser temporárias e removidas após a integração, quando não houver motivo para mantê-las.

Não se recomenda criar branches permanentes adicionais, como `staging`, `testing` ou `qa`, sem uma necessidade concreta.

### 2.1. `main`

A `main` representa o código aprovado para produção.

Diretrizes:

- Não receber commits diretamente no fluxo normal.
- Receber alterações por Pull Requests.
- Permanecer funcional.
- Ser atualizada a partir de versões aprovadas.
- Servir de referência para tags e releases.

### 2.2. `develop`

A `develop` reúne as alterações integradas durante o desenvolvimento.

Diretrizes:

- Receber Pull Requests de branches de trabalho.
- Ser a base para novas tarefas.
- Passar pelas verificações automatizadas definidas pelo projeto.
- Não representar necessariamente uma versão pronta para produção.
- Servir de base para a criação de branches de release.

### 2.3. Branches temporárias

Branches de trabalho deverão ser criadas a partir da branch correspondente ao contexto da alteração.

No desenvolvimento cotidiano, a base será a `develop`.

Exemplos:

```text
feat/publication-editor
fix/publication-date
docs/setup-instructions
refactor/auth-module
```

As alterações deverão ser integradas por Pull Requests, preferencialmente pequenos e com objetivos bem definidos.

## 3. Fluxo de desenvolvimento cotidiano

O fluxo proposto é:

1. Criar ou selecionar uma tarefa no sistema de organização.
2. Atualizar a branch `develop`.
3. Criar uma branch de trabalho a partir dela.
4. Implementar a alteração em commits pequenos e coerentes.
5. Executar localmente as verificações pertinentes.
6. Abrir um Pull Request direcionado à `develop`.
7. Descrever o objetivo, as alterações e como testar.
8. Realizar revisão por outro integrante, sempre que possível.
9. Corrigir os problemas identificados e aguardar a aprovação das verificações automatizadas.
10. Integrar o Pull Request.

A revisão deverá ser proporcional ao tamanho e ao risco da alteração. Não se pretende transformar toda mudança pequena em um processo burocrático.

## 4. Preparação e publicação de versões

### 4.1. Criação de uma release

Quando um conjunto de alterações estiver suficientemente pronto para ser validado e publicado, deverá ser criada uma branch temporária de release a partir da `develop`.

Exemplo:

```text
release/1.2.0
```

Essa branch representa uma versão candidata específica.

A partir de sua criação:

- Novas funcionalidades não deverão ser adicionadas à release.
- O trabalho deverá se concentrar em testes, correções e estabilização.
- A branch deverá ser implantada no ambiente de staging.
- As alterações realizadas na release deverão ser mantidas sincronizadas com a `develop`.

A duração da release dependerá do tempo necessário para validar e corrigir a versão. Não haverá obrigação de seguir um calendário fixo.

### 4.2. Validação em staging

O ambiente de staging deverá receber a versão correspondente à branch de release.

A validação poderá incluir:

- Verificações automatizadas.
- Testes unitários e de integração.
- Testes de API.
- Verificações de autorização e permissões.
- Testes dos fluxos essenciais da interface.
- Avaliação da experiência de uso.
- Verificação de migrations e configurações necessárias.

A abrangência dos testes deverá acompanhar a maturidade do projeto e os riscos das alterações.

### 4.3. Correções durante a release

Problemas identificados durante a validação deverão ser corrigidos antes da publicação.

O fluxo recomendado é:

1. Criar uma branch de correção a partir da release correspondente.
2. Implementar a correção.
3. Abrir um Pull Request para a branch de release.
4. Executar as verificações pertinentes.
5. Integrar a correção após aprovação.
6. Garantir que a mesma correção também esteja presente na `develop`.

A sincronização poderá ocorrer por meio de um Pull Request específico ou pela integração da branch de release à `develop`, conforme o tamanho das alterações e a situação das branches.

O princípio obrigatório é evitar que uma correção incorporada à versão publicada fique ausente do desenvolvimento contínuo.

Não se deverá reimplementar manualmente a mesma correção em duas branches quando for possível reaproveitar o commit original.

### 4.4. Aprovação e publicação

Quando a versão estiver aprovada:

1. Abrir um Pull Request da branch de release para `main`.
2. Executar as verificações finais.
3. Revisar e aprovar a integração.
4. Integrar a release à `main`.
5. Criar a tag correspondente à versão.
6. Publicar o GitHub Release.
7. Implantar em produção o código identificado pela versão publicada.
8. Encerrar a branch de release após a conclusão do processo.

O deploy deverá utilizar exatamente o código correspondente à versão aprovada, evitando diferenças entre o que foi validado e o que foi publicado.

## 5. Feature flags

Feature flags são mecanismos que permitem controlar a ativação de funcionalidades sem necessariamente remover seu código da aplicação.

Podem ser utilizadas para:

- Desenvolver e integrar funcionalidades que ainda não serão disponibilizadas.
- Testar funcionalidades em staging antes de ativá-las em produção.
- Liberar funcionalidades gradualmente.
- Restringir funcionalidades a determinados grupos de usuários durante testes.

Exemplo conceitual:

```ts
if (features.documentLibrary) {
  // Disponibiliza a funcionalidade.
}
```

Uma mesma funcionalidade poderá estar habilitada em staging e desabilitada em produção.

As feature flags não substituem branches de trabalho e não devem ser utilizadas para esconder código incompleto que comprometa outras partes do sistema.

Também não substituem controles de autorização e segurança.

Recomenda-se adotar mecanismos simples inicialmente, introduzindo ferramentas específicas apenas quando houver necessidade concreta.

Flags temporárias deverão possuir critérios de remoção para evitar acúmulo de código desnecessário e combinações difíceis de testar.

## 6. Correções urgentes em produção

Problemas críticos encontrados em produção poderão exigir uma correção fora do ciclo normal de release.

O fluxo proposto é:

1. Criar uma branch `hotfix/*` a partir da `main`.
2. Implementar a correção.
3. Abrir um Pull Request para `main`.
4. Executar as verificações necessárias.
5. Aprovar e integrar a correção.
6. Criar uma nova versão e tag.
7. Implantar a correção em produção.
8. Integrar a mesma correção à `develop` e a qualquer release em andamento.

A correção deverá ser incorporada ao desenvolvimento contínuo para evitar que o problema reapareça em versões futuras.

## 7. Versionamento e tags

Recomenda-se utilizar **Semantic Versioning (SemVer)**, no formato:

```text
MAJOR.MINOR.PATCH
```

Exemplo:

```text
v1.4.2
```

Os componentes possuem os seguintes significados:

| Componente | Critério |
|---|---|
| `MAJOR` | Mudanças incompatíveis com versões anteriores. |
| `MINOR` | Adição de funcionalidades compatíveis. |
| `PATCH` | Correções compatíveis e melhorias que não introduzem novas funcionalidades relevantes. |

A numeração deverá refletir o impacto das alterações sobre os usuários e sobre a compatibilidade do sistema.

### 7.1. Tags

Tags deverão identificar commits específicos correspondentes às versões publicadas.

Recomenda-se utilizar tags anotadas:

```bash
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin v1.2.0
```

As tags não são branches e não acompanham novas alterações. Sua finalidade é identificar permanentemente o código correspondente a determinada versão.

As tags de versões publicadas não deverão ser movidas ou reutilizadas para identificar outro commit.

### 7.2. GitHub Releases

Cada versão estável deverá possuir um GitHub Release associado à sua tag.

O registro deverá apresentar, conforme aplicável:

- Identificação da versão.
- Data de publicação.
- Novas funcionalidades.
- Correções.
- Mudanças incompatíveis.
- Instruções de atualização.
- Observações relevantes para implantação.

As notas poderão ser geradas automaticamente a partir dos Pull Requests e commits, mas deverão ser revisadas antes da publicação.

### 7.3. Versões preliminares

Quando houver necessidade de identificar versões candidatas, poderão ser utilizados sufixos de pré-lançamento:

```text
v1.2.0-alpha.1
v1.2.0-beta.1
v1.2.0-rc.1
```

Uma `release candidate` (RC) representa uma versão candidata à publicação definitiva.

A adoção dessas nomenclaturas não precisa ser obrigatória desde o início. Poderá ser introduzida quando facilitar a identificação e validação das versões de teste.

## 8. Integração e implantação contínuas

A CI deverá executar verificações automaticamente nos Pull Requests e nas atualizações das branches relevantes.

Proposta de organização:

| Evento | Verificações |
|---|---|
| PR para `develop` | Instalação, verificação de tipos, lint, testes disponíveis e build. |
| PR para `release/*` | Verificações anteriores e testes adicionais conforme a maturidade do projeto. |
| PR para `main` | Verificações finais obrigatórias. |
| Criação de tag `v*` | Preparação das notas e publicação do GitHub Release. |
| Release aprovada | Implantação controlada em produção. |

As verificações obrigatórias deverão evoluir conforme a implementação dos testes.

A implantação em produção deverá ser separada da CI. Migrations deverão ser planejadas e executadas por procedimento controlado.

O processo de deploy deverá assegurar que a versão implantada corresponda ao código efetivamente aprovado e identificado pela tag.

## 9. Evolução do fluxo após o lançamento inicial

Durante o desenvolvimento inicial, o projeto contará com uma equipe pequena e relativamente fixa, além de um prazo de entrega definido.

Nesse contexto, o fluxo deverá priorizar:

- Rapidez na integração.
- Organização suficiente para evitar conflitos e retrabalho.
- Revisões proporcionais às alterações.
- Automação das verificações essenciais.
- Procedimentos simples e compreensíveis.

Após o lançamento inicial, o projeto deverá permitir contribuições de estudantes, desenvolvedores externos e outras pessoas interessadas.

A estrutura de branches poderá permanecer a mesma, mas o processo de contribuição deverá ser mais explícito e documentado.

### 9.1. Contribuições externas

O fluxo recomendado será:

1. Consultar o `CONTRIBUTING.md`.
2. Abrir uma Issue para discutir a proposta, quando pertinente.
3. Criar um fork do repositório.
4. Criar uma branch de trabalho no fork.
5. Implementar e testar a alteração.
6. Abrir um Pull Request direcionado à `develop`.
7. Aguardar revisão e eventuais solicitações de ajustes.
8. Integrar a contribuição após aprovação.

A equipe mantenedora continuará responsável por revisar e decidir quais alterações serão incorporadas ao projeto.

A abertura do código não implica aceitação automática de todas as contribuições nem acesso de colaboradores externos à infraestrutura de produção.

### 9.2. Releases sem calendário fixo

Após o lançamento inicial, as versões poderão ser publicadas sempre que houver alterações suficientes e aprovadas.

Não haverá obrigação de lançar versões em intervalos predefinidos.

Uma release poderá permanecer em validação pelo tempo necessário, sem pressão para publicação antecipada.

Várias contribuições poderão ser integradas à `develop` antes da preparação da próxima versão.

## 10. Pontos para discussão e decisão

As seguintes questões deverão ser avaliadas pela equipe antes de incorporar esta proposta aos documentos principais:

- [ ] Adotar `develop` como branch permanente.
- [ ] Manter `main` exclusivamente para versões aprovadas e publicadas.
- [ ] Adotar branches temporárias `release/x.y.z`.
- [ ] Definir o procedimento de sincronização das correções entre release e develop.
- [ ] Definir quando será obrigatória a revisão por outra pessoa.
- [ ] Definir as verificações obrigatórias da CI para cada branch.
- [ ] Definir como serão realizados os deploys de staging e produção.
- [ ] Adotar Semantic Versioning.
- [ ] Definir o procedimento de criação de tags e GitHub Releases.
- [ ] Decidir se versões preliminares serão utilizadas.
- [ ] Definir em que situações serão utilizadas feature flags.
- [ ] Definir quais regras adicionais serão exigidas para contribuições externas.

## 11. Possível distribuição das informações na documentação

Após a aprovação do fluxo, recomenda-se avaliar a seguinte distribuição:

| Arquivo | Conteúdo |
|---|---|
| `README.md` | Apresentação do projeto, finalidade, funcionalidades principais, tecnologias e orientações iniciais. |
| `CONTRIBUTING.md` | Preparação do ambiente, convenções de branches, commits, Pull Requests, revisão e testes para contribuidores. |
| `SECURITY.md` | Orientações para comunicação responsável de vulnerabilidades. |
| `ORGANIZACAO-DO-DESENVOLVIMENTO.md` | Organização do repositório, estrutura de branches, fluxo geral de desenvolvimento, ambientes e continuidade institucional. |
| `REFERENCIA-TECNICA.md` | Stack, arquitetura, tecnologias, testes, CI, implantação e decisões técnicas. |
| `docs/` | Documentação detalhada, procedimentos operacionais, decisões e referências complementares. |

O fluxo de releases e versionamento poderá ficar no documento de organização do desenvolvimento ou em um documento próprio, dependendo do volume e da complexidade que adquirir.

O `README.md` e o `CONTRIBUTING.md` deverão apresentar apenas as informações necessárias aos respectivos públicos, evitando duplicar integralmente a documentação técnica e operacional.

---

**Observação final:** esta proposta deverá ser revisada em conjunto com o `ORGANIZACAO-DO-DESENVOLVIMENTO.md` e o `REFERENCIA-TECNICA.md`. A aprovação de mudanças no fluxo de desenvolvimento poderá exigir atualizações nesses documentos e nos arquivos principais do repositório.
