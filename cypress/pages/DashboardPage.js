class DashboradPage {
    directoryMenu() {
        cy.contains('Directory').click();
    }

    pageTitle() {
        return cy.get('.oxd-topbar-header-breadcrumb');
    }
}

export default new DashboradPage();