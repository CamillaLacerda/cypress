describe('Lista de compras', () => {
  let produto

  beforeEach(() => {
    cy.criarProduto().then((criado) => {
      produto = criado
      cy.visitarLogado('/home')
      cy.contains('.card-body', produto.nome).find('[data-testid="adicionarNaLista"]').click()
    })
    verProduto(1)
  })

  /** O valor do item precisa acompanhar a quantidade. */
  function verProduto(quantidade) {
    cy.then(() => {
      cy.get('.card-body').should('have.length', 1)
      cy.porTestId('shopping-cart-product-name').should('contain.text', produto.nome)
      cy.porTestId('shopping-cart-product-quantity').invoke('text').should('match', new RegExp(`^\\D*${quantidade}$`))
      cy.contains('.card-body p', new RegExp(`^Preço R\\$\\s*${produto.preco * quantidade}$`))
    })
  }

  it('Adicionar um produto', () => {
    cy.location('pathname').should('eq', '/minhaListaDeProdutos')
    verProduto(1)
  })

  it('Aumentar a quantidade', () => {
    cy.porTestId('product-increase-quantity').click()

    verProduto(2)
  })

  it('Diminuir a quantidade', () => {
    cy.porTestId('product-increase-quantity').click()
    verProduto(2)
    cy.porTestId('product-decrease-quantity').click()

    verProduto(1)
  })

  it('Limpar a lista', () => {
    cy.porTestId('limparLista').click()

    cy.porTestId('shopping-cart-empty-message').should('have.text', 'Seu carrinho está vazio')
  })

  // Falha hoje por um defeito do front, descrito em docs/defeitos.md. Rode com: npm run test:defeitos
  const defeitoConhecido = Cypress.expose('defeitosConhecidos') ? it : it.skip

  defeitoConhecido('Diminuir a última unidade tira o produto da lista', () => {
    cy.porTestId('product-decrease-quantity').click()

    cy.porTestId('shopping-cart-empty-message').should('have.text', 'Seu carrinho está vazio')
  })
})
