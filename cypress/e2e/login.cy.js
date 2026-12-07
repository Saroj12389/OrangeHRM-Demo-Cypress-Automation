
describe('OrangeHRM Login Tests', () => {
  
  it('Verify OrangeHRM login page loads successfully', () => {

    // Link to open OrangeHRM login page
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // wait for the network request
    cy.wait(2000);
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Verify successful login, it may redirect to dashboard
    cy.url().should('include', '/dashboard');

  });
});

