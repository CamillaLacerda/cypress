import { novoProduto, novoUsuario } from './massa'

/** Dados prontos para preencher um formulário. Não cria nada na API. */
Cypress.Commands.add('novoUsuario', (opcoes) => cy.wrap(novoUsuario(opcoes), { log: false }))
Cypress.Commands.add('novoProduto', () => cy.wrap(novoProduto(), { log: false }))

/** Localiza pelo data-testid, que não muda quando o visual da página muda. */
Cypress.Commands.add('porTestId', (id) => cy.get(`[data-testid="${id}"]`))

/** Chama a API. Não falha sozinho com status de erro: quem confere é o teste. */
Cypress.Commands.add('api', (method, caminho, { body, token, qs } = {}) =>
  cy.request({
    method,
    url: `${Cypress.expose('apiUrl')}${caminho}`,
    body,
    qs,
    headers: token ? { Authorization: token } : {},
    failOnStatusCode: false,
  }),
)

Cypress.Commands.add('criarUsuario', (opcoes) => {
  const usuario = novoUsuario(opcoes)
  cy.api('POST', '/usuarios', { body: usuario }).its('status').should('eq', 201)
  return cy.wrap(usuario, { log: false })
})

Cypress.Commands.add('tokenDe', ({ email, password }) =>
  cy.api('POST', '/login', { body: { email, password } }).its('body.authorization').should('be.a', 'string'),
)

/** Cria o produto pela API, com um administrador próprio. */
Cypress.Commands.add('criarProduto', () => {
  const produto = novoProduto()
  cy.criarUsuario({ administrador: true })
    .then((administrador) => cy.tokenDe(administrador))
    .then((token) => cy.api('POST', '/produtos', { body: produto, token }))
    .its('status')
    .should('eq', 201)
  return cy.wrap(produto, { log: false })
})

/** Abre a página já logado: o login é feito pela API, e o token fica onde o front o procura. */
Cypress.Commands.add('visitarLogado', (caminho, opcoes) =>
  cy.criarUsuario(opcoes).then((usuario) => {
    cy.tokenDe(usuario).then((token) => {
      cy.visit(caminho, {
        onBeforeLoad({ localStorage }) {
          localStorage.setItem('serverest/userToken', token)
          localStorage.setItem('serverest/userEmail', usuario.email)
        },
      })
    })
  }),
)

/** Confere todos os avisos da página, na ordem em que aparecem. */
Cypress.Commands.add('verMensagens', (...mensagens) => {
  cy.get('.alert > span, .alert > .alert-link').should(($avisos) => {
    expect([...$avisos].map((aviso) => aviso.innerText.trim())).to.deep.equal(mensagens)
  })
})
