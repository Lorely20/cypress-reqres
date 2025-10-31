describe('Login Exitoso - ExpandTesting', () => {
  it('Debe iniciar sesión correctamente con credenciales válidas', () => {
    cy.visit('https://practice.expandtesting.com/login');
    cy.get('#username').type('practice');
    cy.get('#password').type('SuperSecretPassword!');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/secure');

    //  Espera mensaje en la página de éxito
    cy.get('#flash').should('contain', 'You logged into a secure area!');
  });
});
