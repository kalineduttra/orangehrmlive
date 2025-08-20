const { validUser } = Cypress.env()

describe('Given that the user is on the password reset screen', () => {
    beforeEach('', () => {
        cy.visit('/')
        cy.get('.orangehrm-login-forgot > .oxd-text').click()
    })
    it(`Then a success message should be displayed`, () => {
        cy.get('.oxd-input').type(validUser)
        cy.contains('button', 'Reset Password').click()
        cy.contains('Reset Password link sent successfully').should('be.visible')
    })
    it('Then it should display a mandatory message when leaving the user field empty', () => {
        cy.get('.oxd-input').type(' ')
        cy.contains('button', 'Reset Password').click()
        cy.contains('Required').should('be.visible')
    })
    it('Then the system should return to the login screen when you click cancel', () => {
        cy.contains('button', 'Cancel').click()
        cy.url().should('include', '/login')
    })
  })
