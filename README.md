# Testes com Cypress: ServeRest

[![Testes Cypress](https://github.com/CamillaLacerda/cypress/actions/workflows/testes.yml/badge.svg)](https://github.com/CamillaLacerda/cypress/actions/workflows/testes.yml)

Testes de tela e de API da [ServeRest](https://serverest.dev), uma loja virtual feita para praticar testes, com Cypress e JavaScript.

A mesma aplicação é testada em outros projetos: [API com RestAssured](https://github.com/CamillaLacerda/serverest-api-tests), [Web com Selenium e Cucumber](https://github.com/CamillaLacerda/serverest-web-tests) e [performance com JMeter](https://github.com/CamillaLacerda/serverest-performance-tests).

## O que é testado

| Grupo | Testes | Exemplos |
|---|---|---|
| Tela: login | 5 | Cliente, administrador, senha errada, campos vazios |
| Tela: cadastro | 4 | Cliente, administrador, e-mail repetido |
| Tela: produtos | 4 | Cadastrar, excluir, pesquisar, nome repetido |
| Tela: lista de compras | 4 | Adicionar, mudar a quantidade, limpar |
| API: login | 2 | Token com dados corretos, senha errada |
| API: produtos | 3 | Cadastrar, consultar e excluir; permissões |

Há mais um teste, que reproduz um [defeito encontrado na loja](docs/defeitos.md). Ele aparece como pendente na execução normal.

## Tecnologias

Cypress 16, JavaScript, Node.js e GitHub Actions.

## Como rodar

Você precisa do Node.js 22 e do Google Chrome. No Windows, use o Git Bash e uma pasta de caminho curto, como `C:\projetos`.

1. Instale as dependências:

   ```
   npm ci
   ```

2. Inicie a loja e deixe o terminal aberto. Na primeira vez, o front é compilado, o que leva alguns minutos:

   ```
   npm run loja
   ```

3. Em outro terminal, rode os testes:

   ```
   npm test
   ```

Para acompanhar cada passo na interface do Cypress, use `npm run test:abrir`.

## Organização

| Pasta | Responsabilidade |
|---|---|
| `cypress/e2e/tela` | Testes que usam o navegador |
| `cypress/e2e/api` | Testes que chamam a API com `cy.request` |
| `cypress/support/commands.js` | Comandos próprios, como `cy.criarProduto()` e `cy.visitarLogado()` |
| `cypress/support/massa.js` | Dados únicos para cada teste |
| `cypress/support/e2e.js` | Limpeza depois de cada teste |
| `ambiente` | Script que inicia a API e o front com versões fixas |

## Decisões

- **Dados pela API:** o que o teste precisa antes de começar é criado por `cy.request`, inclusive o login. A tela só é usada no que está sendo testado.
- **Testes independentes:** cada um cria os próprios dados e apaga tudo no final, mesmo quando falha.
- **Sem esperas fixas:** nenhum `cy.wait` com tempo. O Cypress repete cada verificação até ela passar ou o tempo acabar.
- **Comandos em vez de Page Objects:** o projeto com Selenium usa Page Objects. Aqui, a ação que mais de um arquivo usa vira um comando, e a que só um arquivo usa fica nele.
- **Loja local:** a API e o front rodam na própria máquina, com versões fixas, sem depender do servidor público.
