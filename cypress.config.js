const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080',
  },
  // Valores que os testes leem com Cypress.expose().
  expose: {
    apiUrl: 'http://localhost:3000',
    defeitosConhecidos: false,
  },
  screenshotsFolder: 'resultado/capturas',
})
