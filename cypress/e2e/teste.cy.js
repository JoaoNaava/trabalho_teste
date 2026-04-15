describe('Teste de Login', () => {

  it('Login com sucesso', () => {
    
    // Abre o sistema (ajuste o caminho se necessário)
    cy.visit('index.html')
    
    // Preenche usuário
    cy.get('#username').type('admin')
    
    // Preenche senha
    cy.get('#password').type('1234')
    
    // Clica no botão de login
    cy.get('button').click()
    
    // Verifica mensagem de sucesso
    cy.contains('Login realizado com sucesso!')
    
  })


  it('Login com erro', () => {

    cy.visit('index.html')

    cy.get('#username').type('errado')
    cy.get('#password').type('errado')

    cy.get('button').click()

    // Verifica mensagem de erro
    cy.contains('Usuário ou senha inválidos!')

  })

})