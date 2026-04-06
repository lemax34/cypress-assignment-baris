import HomePage from '../pages/HomePage'
import NavBar from '../components/NavBar'
import LoginModal from '../components/LoginModal'

describe('Login Tests', () => {

  let user
  let messages

  before(() => {
    cy.fixture('user').then((data) => { user = data })
    cy.fixture('messages').then((data) => { messages = data })
  })

  beforeEach(() => {
    HomePage.visit()
    NavBar.clickLogin()
    LoginModal.waitForModal()
  })

  it('should show error for invalid username', () => {
    LoginModal.loginAndExpectAlert(user.invalidUser, messages.login.userNotExist)
  })

  it('should login successfully with valid credentials', () => {
    LoginModal.loginAndVerifyWelcome(user.validUser)
  })

  it('should show error for wrong password', () => {
    LoginModal.loginAndExpectAlert(user.wrongPassword, messages.login.wrongPassword)
  })

  it('should show error for empty username and password', () => {
    LoginModal.submitAndExpectAlert(messages.login.emptyFields)
  })

  it('should logout successfully after login', () => {
    LoginModal.loginAndVerifyWelcome(user.validUser)
    NavBar.clickLogout()
    NavBar.verifyLoggedOut()
  })

})
