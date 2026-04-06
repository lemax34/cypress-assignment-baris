class Utils {

  waitForModal(modalSelector) {
    cy.get(modalSelector)
      .should('be.visible')
      .and('have.class', 'show')
      .and('have.css', 'opacity', '1')
  }

  fillField(selector, value) {
    cy.get(selector).clear().type(value)
  }

  fillFieldAndVerify(selector, value) {
    cy.get(selector).clear().type(value).should('have.value', value)
  }

  parsePrice(priceText) {
    return Number(priceText.replace(/[^0-9.]/g, ''))
  }

  verifyAlertOnAction(actionFn, expectedMessage) {
    let alertFired = false

    cy.on('window:alert', (text) => {
      expect(text).to.eq(expectedMessage)
      alertFired = true
    })

    actionFn()

    cy.wrap(null).should(() => {
      expect(alertFired, `Expected alert: "${expectedMessage}"`).to.be.true
    })
  }

}

export default new Utils()
