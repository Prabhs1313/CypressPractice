export class OrangeCRMPage {
    userName = 'input[name="username"]'
    password = 'input[name="password"]'
    loginBtn = 'button[type="submit"]'

    navigateUrl(url: string) {
        cy.visit(url)
    }

    enterUName(uName: string) {
        cy.get(this.userName).type(uName)
        return this;
    }
    enterUPass(pass: string) {
        cy.get(this.password).type(pass)
        return this;
    }
    clickLoginBtn() {
        cy.get(this.loginBtn).click()
        return this;
    }

    // 2. Collective master method
    loginApplication(uName: string, password: string) {
        this.enterUName(uName)
        this.enterUPass(password)
        this.clickLoginBtn()
    }

    clickOnPIMLink(){
        cy.contains('.oxd-main-menu-item', 'PIM').click()
    }

    selectAndSearchEmployeeInformation(){
        cy.contains('.oxd-main-menu-item', 'PIM').click()
    }

}