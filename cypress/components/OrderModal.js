import Utils from '../support/utils'

class OrderModal {

  modal = '#orderModal'
  nameInput = '#name'
  countryInput = '#country'
  cityInput = '#city'
  creditCardInput = '#card'
  monthInput = '#month'
  yearInput = '#year'
  purchaseButton = () => cy.contains('button', 'Purchase')
  confirmationModal = '.sweet-alert'
  confirmationText = '.lead'
  confirmationButton = '.sweet-alert .confirm'

  waitForModal() {
    Utils.waitForModal(this.modal)
  }

  fillOrderForm(purchaseInfo) {
    Utils.fillField(this.nameInput, purchaseInfo.name)
    Utils.fillField(this.countryInput, purchaseInfo.country)
    Utils.fillField(this.cityInput, purchaseInfo.city)
    Utils.fillField(this.creditCardInput, purchaseInfo.creditCard)
    Utils.fillField(this.monthInput, purchaseInfo.month)
    Utils.fillField(this.yearInput, purchaseInfo.year)
  }

  clickPurchase() {
    cy.intercept('POST', '**/deletecart').as('purchaseComplete')
    this.purchaseButton().click()
    cy.wait('@purchaseComplete')
  }

  verifyConfirmation(expectedMessage) {
    cy.get(this.confirmationModal)
      .should('have.class', 'visible')
      .and('contain', expectedMessage)
  }

  confirmPurchase() {
    cy.get(this.confirmationButton).click()
    cy.url().should('include', 'index')
  }

  completePurchase(purchaseInfo, expectedMessage) {
    this.fillOrderForm(purchaseInfo)
    this.clickPurchase()
    this.verifyConfirmation(expectedMessage)
    this.confirmPurchase()
  }

}

export default new OrderModal()
