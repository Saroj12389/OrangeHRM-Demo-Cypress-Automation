
describe('OrangeHRM Login Tests', () => {

  it('Verify OrangeHRM login page loads successfully', () => {

    // Open OrangeHRM login page
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Verify username field
    //cy.get('input[name="username"]').should('be.visible');

    // Verify password field
    //cy.get('input[name="password"]').should('be.visible');

    // Verify login button
    //cy.get('button[type="submit"]').should('be.visible');

    // wait for the network request
    cy.wait(2000);

    cy.get('input[name="username"]').type('Admin');

    cy.get('input[name="password"]').type('admin123');

    cy.get('button[type="submit"]').click();

    cy.wait(2000);

    cy.contains('.oxd-main-menu-item', 'Admin').click();
    cy.url().should('include', '/admin/viewSystemUsers');
    cy.wait(2000);

    cy.contains('.oxd-input-group', 'Username').find('input').type('Saroj Belbase');
    cy.contains('.oxd-input-group', 'User Role').find('.oxd-select-text').click();
    cy.get('.oxd-select-option').contains('ESS').click();

    cy.contains('.oxd-input-group', 'Employee Name').find('input').type('Charles');
    cy.get('.oxd-autocomplete-option').should('be.visible').contains('Charles Carter').click();
    cy.contains('.oxd-input-group', 'Status').find('.oxd-select-text').click();
    cy.get('.oxd-select-option').contains('Enabled').click();
    cy.wait(2000);
    //cy.contains('button', 'Search').click();
    cy.get('button[type="submit"]').click();
    //Assertion, i have verified search results
    cy.get('.oxd-table-body').should('contain', 'Saroj Belbase');

    
  });

});

