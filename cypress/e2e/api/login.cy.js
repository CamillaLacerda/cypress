describe('API de login', () => {
  it('Dados corretos devolvem um token', () => {
    cy.criarUsuario().then(({ email, password }) => {
      cy.api('POST', '/login', { body: { email, password } }).then(({ status, body }) => {
        expect(status).to.eq(200)
        expect(body.message).to.eq('Login realizado com sucesso')
        expect(body.authorization).to.match(/^Bearer .+/)
      })
    })
  })

  it('Senha errada não devolve token', () => {
    cy.criarUsuario().then(({ email }) => {
      cy.api('POST', '/login', { body: { email, password: 'outra-senha' } }).then(({ status, body }) => {
        expect(status).to.eq(401)
        expect(body).to.deep.equal({ message: 'Email e/ou senha inválidos' })
      })
    })
  })
})
