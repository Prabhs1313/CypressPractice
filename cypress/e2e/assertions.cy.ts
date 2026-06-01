describe('Learning Assertions', function(){
it("My Assertions related code", function(){
cy.visit('https://example.cypress.io/')
cy.contains('get').click()

// IMPLICIT ASSERTIONS:
cy.get('#query-btn')
    .should('contain','Button')
    .should('have.class', 'query-btn')
    .should('be.visible')
    .should('be.enabled')

cy.get('#query-btn').invoke('attr','id')
    .should('equal', 'query-btn')

// Chaining of Assertions
cy.get('#query-btn')
    .should('have.class','query-btn')
    .and('be.visible')
    .and('be.enabled')

// EXPLICIT ASSERTIONS:
expect(true).to.be.true
let name  = 'Prabhdeep'
expect(name).to.be.equal('Prabhdeep')

// Assert
assert.equal(4,4,"Case Failed")

// Assert Strict Equals
assert.strictEqual('4','4',"Not Strict equals")
})
})