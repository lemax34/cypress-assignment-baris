import Utils from '../support/utils'
import NavBar from './NavBar'

class LoginModal {

  modal = '#logInModal'
  usernameInput = '#loginusername'
  passwordInput = '#loginpassword'
  loginButton = () => cy.contains('button', 'Log in')

  waitForModal() {
    Utils.waitForModal(this.modal)
    cy.get(this.usernameInput).should('be.visible').and('not.be.disabled')
  }

  fillUsername(username) {
    Utils.fillFieldAndVerify(this.usernameInput, username)
  }

  fillPassword(password) {
    Utils.fillFieldAndVerify(this.passwordInput, password)
  }

  clickLogin() {
    this.loginButton().click()
  }

  login(username, password) {
    this.fillUsername(username)
    this.fillPassword(password)
    this.clickLogin()
  }

  submitAndExpectAlert(expectedMessage) {
    Utils.verifyAlertOnAction(() => {
      this.clickLogin()
    }, expectedMessage)
  }

  loginAndExpectAlert(userData, expectedMessage) {
    Utils.verifyAlertOnAction(() => {
      this.login(userData.username, userData.password)
    }, expectedMessage)
  }

  loginAndVerifyWelcome(userData) {
    this.login(userData.username, userData.password)
    NavBar.verifyWelcomeMessage(userData.username)
  }

}

export default new LoginModal()
