describe('Login Fallido - ExpandTesting', () => {
  it('Debe mostrar error con credenciales incorrectas', () => {
    cy.visit('https://practice.expandtesting.com/login');
    cy.get('#username').type('wronguser');
    cy.get('#password').type('wrongpass');
    cy.get('button[type="submit"]').click();


    cy.get('#flash').should('contain.text', 'invalid');
  });
});
