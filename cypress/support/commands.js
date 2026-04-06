import HomePage from '../pages/HomePage'
import NavBar from '../components/NavBar'
import LoginModal from '../components/LoginModal'

Cypress.Commands.add('loginViaUI', (userData) => {
  HomePage.visit()
  NavBar.clickLogin()
  LoginModal.waitForModal()
  LoginModal.loginAndVerifyWelcome(userData)
})
