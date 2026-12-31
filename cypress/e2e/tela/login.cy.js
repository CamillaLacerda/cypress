describe('Login', () => {
  const entrar = (email, senha) => {
    cy.visit('/login')
    cy.porTestId('email').type(email)
    cy.porTestId('senha').type(senha)
    cy.porTestId('entrar').click()
  }

  it('Cliente entra na loja', () => {
    cy.criarUsuario().then(({ email, password }) => entrar(email, password))

    cy.location('pathname').should('eq', '/home')
    cy.get('h1').should('have.text', 'Serverest Store')
  })

  it('Administrador entra no painel', () => {
    cy.criarUsuario({ administrador: true }).then(({ nome, email, password }) => {
      entrar(email, password)

      cy.location('pathname').should('eq', '/admin/home')
      cy.contains('h1', `Bem Vindo ${nome}`)
    })
  })

  it('Senha errada não permite entrar', () => {
    cy.criarUsuario().then(({ email }) => entrar(email, 'outra-senha'))

    cy.verMensagens('Email e/ou senha inválidos')
    cy.location('pathname').should('eq', '/login')
  })

  it('E-mail e senha são obrigatórios', () => {
    cy.visit('/login')
    cy.porTestId('entrar').click()

    cy.verMensagens('Email é obrigatório', 'Password é obrigatório')
    cy.location('pathname').should('eq', '/login')
  })

  it('A loja exige login', () => {
    cy.visit('/home')

    cy.location('pathname').should('eq', '/login')
  })
})
