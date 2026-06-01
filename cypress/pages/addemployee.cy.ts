export class AddEmployee {

    enterFirstName(firstName: string) {
        cy.wait(2000)
        cy.get('.orangehrm-firstname').type(firstName)
        return this;
    }
    enterLastName(lastName: string) {
        cy.get('.orangehrm-lastname').type(lastName)
        return this;
    }
    clickSaveBtn() {
        cy.wait(2000)
        cy.get('button[type="submit"]').click()
        return this;
    }

    enterUserFirstAndLastName(firstName: string, lastName: string) {
        this.enterFirstName(firstName);
        this.enterLastName(lastName);
        this.clickSaveBtn()
    }

    addEmployeeId(empId: string) {
        // To type a new Employee ID
        cy.contains('label.oxd-label', 'Employee Id')
            .parents('.oxd-input-group')
            .find('input')
            .clear()
            .type(empId);

        // To read or assert the value inside the input box
        cy.contains('label.oxd-label', 'Employee Id')
            .parents('.oxd-input-group')
            .find('input')
            .should('have.value', empId);
    }

    addDriverLicense(num: string) {
        cy.contains('label.oxd-label', "Driver's License Number")
            .parent()
            .next('div')
            .find('input')
            .clear()
            .type(num);
        // cy.xpath('//label[contains(@class, "oxd-label") and text()="Driver\'s License Number"]/../following-sibling::div//input')
        //     .type(num);
    }

    selectNationality(nationality: string) {
        cy.contains('.oxd-input-group', 'Nationality')
            .find('.oxd-select-text')
            .click();

        // Select the option from the global dropdown container
        cy.get('.oxd-select-dropdown')
            .contains(nationality)
            .click();
    }

    selectMaritalStatus(maritalStatus: 'Single' | 'Married' | 'Other') {
        cy.contains('.oxd-input-group', 'Marital Status')
            .find('.oxd-select-text')
            .click();

        // Select the option from the global dropdown container
        cy.get('.oxd-select-dropdown')
            .contains(maritalStatus)
            .click();
    }

    selectGender(gender: 'Male' | 'Female'): void {
        cy.get('.--gender-grouped-field')
            .contains('label', gender)
            .click();
    }

    clickSaveFirstBtn() {
        // Enforce interaction with the first save button instance in the DOM
        cy.get('button[type="submit"]')
            .contains('Save')
            .first()
            .click();
    }

}