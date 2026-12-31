describe('API de produtos', () => {
  it('Administrador cadastra, consulta e exclui um produto', () => {
    cy.criarUsuario({ administrador: true }).then((administrador) => {
      cy.tokenDe(administrador).then((token) => {
        cy.novoProduto().then((produto) => {
          cy.api('POST', '/produtos', { body: produto, token }).then(({ status, body }) => {
            expect(status).to.eq(201)
            expect(body.message).to.eq('Cadastro realizado com sucesso')

            cy.api('GET', `/produtos/${body._id}`).then((consulta) => {
              expect(consulta.status).to.eq(200)
              expect(consulta.body).to.deep.equal({ ...produto, _id: body._id })
            })

            cy.api('DELETE', `/produtos/${body._id}`, { token })
              .its('body.message')
              .should('eq', 'Registro excluído com sucesso')
            cy.api('GET', `/produtos/${body._id}`).its('status').should('eq', 400)
          })
        })
      })
    })
  })

  it('Cadastrar um produto exige login', () => {
    cy.novoProduto().then((produto) => {
      cy.api('POST', '/produtos', { body: produto }).then(({ status, body }) => {
        expect(status).to.eq(401)
        expect(body.message).to.eq('Token de acesso ausente, inválido, expirado ou usuário do token não existe mais')
      })
    })
  })

  it('Cliente não pode cadastrar um produto', () => {
    cy.criarUsuario().then((cliente) => {
      cy.tokenDe(cliente).then((token) => {
        cy.novoProduto().then((produto) => {
          cy.api('POST', '/produtos', { body: produto, token }).then(({ status, body }) => {
            expect(status).to.eq(403)
            expect(body.message).to.eq('Rota exclusiva para administradores')
          })
        })
      })
    })
  })
})
