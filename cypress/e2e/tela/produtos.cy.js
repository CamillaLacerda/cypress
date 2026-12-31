describe('Produtos', () => {
  const cadastrar = ({ nome, preco, descricao, quantidade }) => {
    cy.porTestId('nome').type(nome)
    cy.porTestId('preco').type(preco)
    cy.porTestId('descricao').type(descricao)
    cy.porTestId('quantity').type(quantidade)
    // O identificador está escrito assim, sem o "r", no código do front.
    cy.porTestId('cadastarProdutos').click()
  }

  const linhaDe = ({ nome }) => cy.contains('tbody tr', nome)

  it('Administrador cadastra um produto', () => {
    cy.visitarLogado('/admin/cadastrarprodutos', { administrador: true })
    cy.novoProduto().then((produto) => {
      cadastrar(produto)

      linhaDe(produto).should(($linha) => {
        const dados = [...$linha.find('td')].slice(0, 4).map((celula) => celula.innerText.trim())
        expect(dados).to.deep.equal([produto.nome, '150', produto.descricao, '10'])
      })
    })
  })

  it('Não é possível repetir o nome de um produto', () => {
    cy.criarProduto().then((produto) => {
      cy.visitarLogado('/admin/cadastrarprodutos', { administrador: true })
      cadastrar(produto)
    })

    cy.verMensagens('Já existe produto com esse nome')
  })

  it('Administrador exclui um produto', () => {
    cy.criarProduto().then((produto) => {
      cy.criarProduto().then((outroProduto) => {
        cy.visitarLogado('/admin/listarprodutos', { administrador: true })
        linhaDe(outroProduto).should('be.visible')
        linhaDe(produto).contains('button', 'Excluir').click()

        // A tabela esvazia enquanto recarrega: o outro produto mostra que ela já voltou.
        cy.get('tbody').should(($tabela) => {
          expect($tabela.text()).to.include(outroProduto.nome).and.not.include(produto.nome)
        })
        cy.api('GET', '/produtos', { qs: { nome: produto.nome } }).its('body.quantidade').should('eq', 0)
      })
    })
  })

  it('Cliente pesquisa um produto pelo nome', () => {
    cy.criarProduto().then((produto) => {
      cy.criarProduto().then((outroProduto) => {
        cy.visitarLogado('/home')
        cy.contains('.card-title', outroProduto.nome).should('be.visible')

        cy.porTestId('pesquisar').type(produto.nome)
        cy.porTestId('botaoPesquisar').click()

        cy.get('.card .card-title').should('have.length', 1).and('have.text', produto.nome)
      })
    })
  })
})
