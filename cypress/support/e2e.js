import './commands'
import { novoUsuario, retirarCriados } from './massa'

// Roda também quando o teste falha. Busca por e-mail e por nome porque parte dos dados é criada pela tela.
afterEach(() => {
  const { usuarios, produtos } = retirarCriados()

  if (produtos.length) {
    const administrador = novoUsuario({ administrador: true })
    usuarios.push(administrador)
    cy.api('POST', '/usuarios', { body: administrador })
    cy.tokenDe(administrador).then((token) => {
      produtos.forEach(({ nome }) => apagar('produtos', { nome }, token))
    })
  }

  cy.then(() => usuarios.forEach(({ email }) => apagar('usuarios', { email })))
  cy.then(retirarCriados)
})

function apagar(recurso, filtro, token) {
  cy.api('GET', `/${recurso}`, { qs: filtro }).then(({ body }) => {
    body[recurso].forEach(({ _id }) => {
      cy.api('DELETE', `/${recurso}/${_id}`, { token }).its('status').should('eq', 200)
    })
  })
}
