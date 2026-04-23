# Automação de QA - Módulo Financeiro Atacadista
Este projeto contém a automação de testes de API para o fluxo financeiro de um ERP do ramo atacadista.

## Tecnologias Utilizadas
- **Cypress**: Automação de E2E e API.
- **JavaScript**: Linguagem base.
- **IA Generativa**: Utilizada para auxílio na criação de massa de dados e cenários de borda.

## Cenários Testados
- [POST] Criação de faturas (Contas a Receber).
- [GET] Consulta de status de integração bancária.
- [PATCH] Baixa de títulos financeiros.

## Como rodar o projeto
1. Clone o repositório.
2. Execute `npm install`.
3. Rode os testes com `npx cypress run`.