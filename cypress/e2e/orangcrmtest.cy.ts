import { AddEmployee } from "../pages/addemployee.cy";
import { OrangeCRMPage } from "../pages/orangecrm_page.cy";
import { menu } from "../pages/orangeHrmPage.cy"
import { StringUtil } from "../support/stringutil"
import { PageUtil } from "../support/pageutil"


describe('Orange CRM Test Suite', () => {
  let orangecrm: OrangeCRMPage;
  let addemployee: AddEmployee;
  let pageutil: PageUtil;


  before(() => {
    orangecrm = new OrangeCRMPage();
    addemployee = new AddEmployee();
    pageutil = new PageUtil();
  });

  // Keep 'it' blocks at the root level of the describe block
  it('Should log in and navigate to PIM in a continuous flow', () => {
    cy.env(['adminUser', 'adminPass', 'baseUrl']).then(({ adminUser, adminPass, baseUrl }) => {
      // 1. Login
      orangecrm.navigateUrl(baseUrl);
      cy.wait(3000)
      orangecrm.loginApplication(adminUser, adminPass);
      cy.wait(3000)
      PageUtil.waitForLoader(5000)
      cy.url().should('include', '/dashboard');

      // 2. Click PIM Link in continuation
      menu.clickMenu('PIM');
      cy.url().should('include', '/pim/viewEmployeeList');

      //3. Add Employee
      cy.contains('button', 'Add').click();
      PageUtil.waitForLoader(10000)
      cy.url().should('include', '/pim/addEmployee');
      const firstName = StringUtil.generateDynamicName('*5')
      addemployee.enterUserFirstAndLastName(firstName, 'Test')
      const employeeId = StringUtil.generateRandomNumber('5')
      addemployee.addEmployeeId(employeeId)
      cy.wait(4000)
      cy.url().should('include', '/pim/viewPersonalDetails/empNumber');
      addemployee.selectNationality('Indian')
      cy.wait(1000)
      addemployee.selectMaritalStatus('Married')
      cy.wait(1000)
      addemployee.selectGender('Male')
      const licenseNo = StringUtil.generateRandomNumber('5')
      addemployee.addDriverLicense(licenseNo)
      addemployee.clickSaveFirstBtn()
      PageUtil.waitForLoader(5000)
    });


  });
});
