Cypress.Commands.add('login', (usuario, senha) => {
  cy.visit('index.html')

  cy.get('#username').type(usuario)
  cy.get('#password').type(senha)
  cy.get('button').click()
})