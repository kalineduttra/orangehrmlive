// Session
Cypress.Commands.add('createSession', (username, password) => {
  cy.session([username, password], () => {
    cy.visit('/auth/login')
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type(username)
    cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input').type(password, { log: false })
    cy.get('.oxd-button').click()
    cy.url().should('contain', '/dashboard/index')
  })
})

// Login
Cypress.Commands.add('login', (username, password) => {
  cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type(username)
  cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input').type(password)
  cy.get('.oxd-button').click()
})

// Reset Password
Cypress.Commands.add('resetPassword', (username) => {
  cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  cy.get('.orangehrm-login-forgot > .oxd-text').click();
  cy.get('.oxd-input').type(username); 
})