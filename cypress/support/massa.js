// Dados únicos para cada teste. Tudo o que sai daqui é apagado no final pelo e2e.js.
// Os testes usam cy.novoUsuario() e cy.novoProduto(), sem importar este arquivo: o Cypress
// empacota cada teste separado do apoio, e a importação criaria uma segunda lista de criados.
const criados = { usuarios: [], produtos: [] }

const codigo = () => `${Date.now()}-${Cypress._.random(1e6)}`

export function novoUsuario({ administrador = false } = {}) {
  const id = codigo()
  const usuario = {
    nome: `Pessoa ${id}`,
    email: `pessoa-${id}@example.com`,
    password: 'senha-de-teste',
    administrador: String(administrador),
  }
  criados.usuarios.push(usuario)
  return usuario
}

export function novoProduto() {
  const produto = {
    nome: `Produto ${codigo()}`,
    preco: 150,
    descricao: 'Produto de teste',
    quantidade: 10,
  }
  criados.produtos.push(produto)
  return produto
}

/** Devolve o que foi criado até agora e recomeça a lista. */
export function retirarCriados() {
  return { usuarios: criados.usuarios.splice(0), produtos: criados.produtos.splice(0) }
}
