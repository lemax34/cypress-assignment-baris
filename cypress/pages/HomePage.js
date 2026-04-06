import Utils from '../support/utils'
import NavBar from '../components/NavBar'
import ProductPage from './ProductPage'

class HomePage {

  categoryItem = '#itemc'
  productCards = '#tbodyid .col-lg-4'
  cardTitle = '.card-title'
  cardPrice = 'h5'

  visit() {
    cy.visit('/')
  }

  navigateToCategory(category) {
    cy.intercept('POST', '**/bycat').as('categoryLoad')
    cy.contains(this.categoryItem, category).click()
    cy.wait('@categoryLoad')
    cy.get(this.productCards).should('have.length.greaterThan', 0)
  }

  selectFirstProduct() {
    return this.selectProductByIndex(0)
  }

  selectProductByIndex(index) {
    return cy.get(this.productCards).eq(index).then($card => {
      const name = $card.find(this.cardTitle).text().trim()
      const price = $card.find(this.cardPrice).text().trim()

      cy.contains(name).click()

      return cy.wrap({ name, price })
    })
  }

  addMultipleProductsToCart(count, category, expectedMessage) {
    const products = []

    Cypress._.times(count, (index) => {
      this.selectProductByIndex(index).then(({ name, price }) => {
        products.push({ name, price })
        ProductPage.addToCart(expectedMessage)
        NavBar.navigateToHome()
        this.navigateToCategory(category)
      })
    })

    return cy.wrap(products)
  }

  verifyPageLoaded() {
    cy.get(this.productCards, { timeout: 15000 }).should('have.length.greaterThan', 0)
  }

}

export default new HomePage()
