import LoginPage from "../pages/LoginPage";

describe('Login Feature', () => {

    beforeEach(() => {
        LoginPage.visit();
        cy.clearCookies();
        cy.clearLocalStorage();
    });

    it('TC01 - Login Sukses', () => {
        cy.get('input[name="username"]').should('be.visible');

        LoginPage.inputUsername('Admin');
        LoginPage.inputPassword('admin123');

        cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/action-summary').as('actionSummary');
        
        LoginPage.clickLogin();

        cy.wait('@actionSummary').its('response.statusCode').should('eq', 200)
    })

    it('TC02 - Login dengan password salah', () => {
        cy.get('input[name="username"]').should('be.visible');

        LoginPage.inputUsername('Admin');
        LoginPage.inputPassword('client');

        cy.intercept('POST', '**/auth/validate', {
            statusCode: 401,
            body: { message: 'Invalid credentials' }
         }).as('wrongPassword');

        LoginPage.clickLogin();

        cy.wait('@wrongPassword').its('response.statusCode').should('eq', 401);
    })

    it('TC03 - Login dengan username salah', () => {
        cy.get('input[name="username"]').should('be.visible');

        LoginPage.inputUsername('client');
        LoginPage.inputPassword('admin123');

        cy.intercept('POST', '**/auth/validate', {
            statusCode: 404,
            body: { message: 'Invalid credentials' }
         }).as('userNotFound');

        LoginPage.clickLogin();

        cy.wait('@userNotFound').its('response.statusCode').should('eq', 404);
    })

    it('TC04 - Login dengan username & password kosong', () => {
        cy.get('input[name="username"]').should('be.visible');

        cy.intercept('POST', '**/auth/validate', {
            statusCode: 400,
            body: { message: 'Username & Password Blank' }
         }).as('blankField');

        LoginPage.clickLogin();

        cy.contains('Required').should('be.visible');
    })
});