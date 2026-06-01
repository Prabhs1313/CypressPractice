
class CommonNavigation {
    menuItmValue = '.oxd-main-menu-item'
    clickMenu(menuName: 'Admin' | 'PIM' | 'Leave' | 'Time' | 'Recruitement' | 'My Info' | 'Performance' | 'Search' | 'Directory' | 'Dashboard') {
        cy.contains(this.menuItmValue, menuName).click()
        return this
    }
}

class PimPage {

}

export const menu = new CommonNavigation();
export const pimPage = new PimPage();