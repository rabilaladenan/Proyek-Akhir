import LoginPage from "../pages/LoginPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";

describe('Forgot Password Feature', () => {

    beforeEach(() => {
        LoginPage.visit();
        cy.clearCookies();
        cy.clearLocalStorage();
    });

    it('TC05 - Reset password Valid', () => {
        ForgotPasswordPage.clickForgot();
        cy.get('input[name="username"]').should('be.visible');

        ForgotPasswordPage.inputUsername('Admin');

        cy.intercept('POST', '**/auth/requestPasswordResetCode', {
            statusCode: 200,
            body: { message: 'Reset Success' }
         }).as('resetSuccess');

        ForgotPasswordPage.clickReset();

        cy.wait('@resetSuccess').its('response.statusCode').should('eq', 200);
    });

    it('TC06 - Reset password username kosong', () => {
        ForgotPasswordPage.clickForgot();
        cy.get('input[name="username"]').should('be.visible');

        cy.intercept('POST', '**/requestPasswordResetCode', {
            statusCode: 400,
            body: { message: 'Username blank' }
         }).as('blankField');

        ForgotPasswordPage.clickReset();

        cy.contains('Required').should('be.visible');
    });

    it('TC07 - Reset password username tidak terdaftar', () => {
        ForgotPasswordPage.clickForgot();
        cy.get('input[name="username"]').should('be.visible');

        ForgotPasswordPage.inputUsername('client');

        cy.intercept('POST', '**/requestPasswordResetCode', {
            statusCode: 404,
            body: { message: 'User not found' }
         }).as('userNotFound');

        ForgotPasswordPage.clickReset();

        cy.wait('@userNotFound').its('response.statusCode').should('eq', 404);
    });
});