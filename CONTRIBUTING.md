# Contribuindo com o projeto

Obrigado pelo interesse em contribuir com o Portal de Informações do
Diretório Acadêmico da UNIFESP–ICT.

## Organização do desenvolvimento

O projeto utiliza um monorepositório, reunindo frontend, backend,
documentação e configurações.

## Fluxo de contribuição

1. Consulte as Issues existentes ou abra uma nova para registrar a tarefa.
2. Crie uma branch a partir da `main` atualizada.
3. Implemente a alteração em commits pequenos e coerentes.
4. Execute as verificações relevantes.
5. Abra um Pull Request direcionado à `main`.
6. Aguarde a revisão e realize os ajustes solicitados.

## Convenção de branches

Sempre que possível, utilize os seguintes prefixos:

- `feat/`: novas funcionalidades.
- `fix/`: correções.
- `docs/`: documentação.
- `refactor/`: refatorações.
- `test/`: testes.
- `chore/`: manutenção e configurações.

Exemplos:

- `feat/publication-editor`
- `fix/publication-date`
- `docs/setup-instructions`

## Commits

Recomenda-se utilizar mensagens claras e objetivas.

Exemplos:

- `feat: add publication creation`
- `fix: validate publication date`
- `docs: update setup instructions`
- `refactor: organize publication module`
- `test: add publication service tests`

## Pull Requests

Cada Pull Request deverá apresentar:

- Objetivo e contexto da alteração.
- Issue relacionada, quando houver.
- Resumo das mudanças.
- Instruções para testar.
- Impactos em banco de dados, variáveis de ambiente ou infraestrutura,
  quando aplicável.

Prefira Pull Requests pequenos e focados.

## Segurança

Nunca inclua no repositório credenciais, tokens, chaves privadas,
arquivos `.env` com valores reais, dados pessoais ou informações
privadas de produção.
