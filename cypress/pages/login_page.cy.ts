export class LoginPage {

    username = '#uname'
    userpass = '#pwd'
    submitBtn = '[type="submit"]'
    successMsg = 'h2'

    navigate(url: string) {
        cy.visit(url)
    }
    enterUsername(uName: string) {
        cy.get(this.username).type(uName)
    }
    enterPassword(pass: string) {
        cy.get(this.userpass).type(pass)
    }
    clickLoginButton() {
        cy.get(this.submitBtn).click()
    }
    checkSuccessMessageVisibility(msg: string) {
        cy.get(this.successMsg).should('contain', msg)
    }

}