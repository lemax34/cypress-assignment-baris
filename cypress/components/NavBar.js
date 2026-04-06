class NavBar {

  homeLink = '.nav-link[href="index.html"]'
  loginButton = '#login2'
  cartLink = '#cartur'
  logoutLink = '#logout2'
  welcomeUser = '#nameofuser'

  navigateToHome() {
    cy.get(this.homeLink).click()
  }

  clickLogin() {
    cy.get(this.loginButton).click()
  }

  navigateToCart() {
    cy.get(this.cartLink).click()
  }

  clickLogout() {
    cy.get(this.logoutLink).click()
  }

  verifyWelcomeMessage(username) {
    cy.get(this.welcomeUser).should('contain', `Welcome ${username}`)
  }

  verifyLoggedOut() {
    cy.get(this.loginButton).should('be.visible')
    cy.get(this.logoutLink).should('not.be.visible')
  }

}

export default new NavBar()
