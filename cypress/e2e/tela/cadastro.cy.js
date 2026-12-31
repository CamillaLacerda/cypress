describe('Cadastro de usuário', () => {
  beforeEach(() => cy.visit('/cadastrarusuarios'))

  const cadastrar = ({ nome, email, password, administrador }) => {
    cy.porTestId('nome').type(nome)
    cy.porTestId('email').type(email)
    cy.porTestId('password').type(password)
    if (administrador === 'true') cy.porTestId('checkbox').check()
    cy.porTestId('cadastrar').click()
  }

  it('Cliente se cadastra e entra na loja', () => {
    cy.novoUsuario().then(cadastrar)

    cy.verMensagens('Cadastro realizado com sucesso')
    cy.location('pathname').should('eq', '/home')
    cy.get('h1').should('have.text', 'Serverest Store')
  })

  it('Administrador se cadastra e entra no painel', () => {
    cy.novoUsuario({ administrador: true }).then((administrador) => {
      cadastrar(administrador)

      cy.verMensagens('Cadastro realizado com sucesso')
      cy.location('pathname').should('eq', '/admin/home')
      cy.contains('h1', `Bem Vindo ${administrador.nome}`)
    })
  })

  it('Não é possível repetir o e-mail', () => {
    cy.criarUsuario().then(cadastrar)

    cy.verMensagens('Este email já está sendo usado')
  })

  it('Nome, e-mail e senha são obrigatórios', () => {
    cy.porTestId('cadastrar').click()

    cy.verMensagens('Nome é obrigatório', 'Email é obrigatório', 'Password é obrigatório')
  })
})
