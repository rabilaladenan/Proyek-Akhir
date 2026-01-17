class ForgotPasswordPage {
    clickForgot() {
        cy.contains('Forgot your password?').click();
    }

    inputUsername(username) {
        cy.get('input[name="username"]').type(username);
    }

    clickReset() {
        cy.contains('button', 'Reset Password').click();
    }

    successMessage() {
        return cy.get('.orangehrm-card-container');
    }
}

export default new ForgotPasswordPage();