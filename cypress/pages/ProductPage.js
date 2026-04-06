import Utils from '../support/utils'

class ProductPage {

  productName = '.name'
  priceContainer = '.price-container'
  productDescription = '#more-information'
  addToCartButton = () => cy.contains('a', 'Add to cart')

  verifyProductDetails(name, price) {
    cy.get(this.productName).should('contain', name)
    cy.get(this.priceContainer).should('contain', price)
    cy.get(this.productDescription).should('be.visible')
  }

  addToCart(expectedMessage) {
    Utils.verifyAlertOnAction(() => {
      this.addToCartButton().click()
    }, expectedMessage)
  }

}

export default new ProductPage()
