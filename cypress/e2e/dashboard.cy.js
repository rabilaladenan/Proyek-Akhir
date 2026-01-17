import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

describe('Dashboard feature', () => {

    beforeEach(() => {
        LoginPage.visit();
        LoginPage.inputUsername('Admin');
        LoginPage.inputPassword('admin123');
        LoginPage.clickLogin();    
    });

    it('TC08 - Akses Directory', () => {
        cy.intercept('GET', '**/directory/employee**').as('directoryApi');

        DashboardPage.directoryMenu();

        cy.wait('@directoryApi').its('response.statusCode').should('eq', 200);
    });

    it('TC09 - Validasi halaman direktori', () => {
        cy.intercept('GET', '**/directory/employee**').as('directoryApi');

        DashboardPage.directoryMenu();

        cy.wait('@directoryApi');
        DashboardPage.pageTitle().should('contain', 'Directory');
    });
});