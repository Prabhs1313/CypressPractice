export class PageUtil {
    /**
     * Selects an option from a standard HTML <select> dropdown
     */
    static selectDropdown(selector: string, value: string): void {
        cy.get(selector).select(value);
    }

    /**
     * Checks a radio button group by value
     */
    static selectRadio(selector: string, value: string): void {
        cy.get(selector).check(value);
    }

    /**
     * Sets a checkbox to checked or unchecked
     */
    static setCheckbox(selector: string, shouldCheck: boolean): void {
        if (shouldCheck) {
            cy.get(selector).check().should('be.checked');
        } else {
            cy.get(selector).uncheck().should('not.be.checked');
        }
    }

    /**
     * Selects an option from a custom <ul> / <li> dropdown.
     * @param dropdownSelector The clickable element that expands the dropdown menu
     * @param listOptionsSelector The selector for the <li> options inside the menu
     * @param optionText The exact text of the item you want to choose
     */
    static selectCustomDropdown(dropdownSelector: string, listOptionsSelector: string, optionText: string): void {
        // 1. Click the dropdown to expand the options list
        cy.get(dropdownSelector).click();

        // 2. Find the specific <li> containing your target text and click it
        cy.get(listOptionsSelector).contains(optionText).click();
    }

    /**
     * Directly interacts with an item inside a permanently visible ul/li list or navigation panel
     */
    static selectListItem(listOptionsSelector: string, optionText: string): void {
        cy.get(listOptionsSelector).contains(optionText).click();
    }

    static waitForLoader(timeoutMs: number = 10000): void {
        cy.get('.oxd-form-loader', { timeout: timeoutMs }).should('not.exist');
    }
}