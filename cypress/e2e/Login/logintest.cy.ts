import { LoginPage } from "../../pages/login_page.cy";

describe('My first test suite', function () {
    let loginPage: LoginPage;

    before(() => {
        // Safe instantiation within the Cypress lifecycle runner
        loginPage = new LoginPage(); 
    });

    it('Login Test Case', function () {
        loginPage.navigate('https://trytestingthis.netlify.app/');
        loginPage.enterUsername('test');
        loginPage.enterPassword('test');
        loginPage.clickLoginButton();
        
        // Assertions are highly visible right inside the test case
        cy.contains('Login Successful').should('be.visible');
    });
});