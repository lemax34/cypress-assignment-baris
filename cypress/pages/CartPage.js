import Utils from '../support/utils'

class CartPage {

  tableBody = '#tbodyid'
  tableRows = '#tbodyid tr'
  totalPrice = '#totalp'
  placeOrderButton = () => cy.contains('button', 'Place Order')

  nameColumn = 1
  priceColumn = 2

  verifyProducts(products) {
    products.forEach(({ name, price }) => {
      this.verifyProduct(name, price)
    })
  }

  verifyProduct(name, price) {
    cy.get(this.tableRows).should('have.length.greaterThan', 0)

    cy.get(this.tableBody).contains('tr', name).then((row) => {
      cy.wrap(row).find('td').eq(this.nameColumn).should('contain', name)
      const expectedPrice = String(Utils.parsePrice(price))
      cy.wrap(row).find('td').eq(this.priceColumn).should('have.text', expectedPrice)
    })
  }

  verifyTotal() {
    let sum = 0

    cy.get(this.tableRows).each((row) => {
      const priceText = row.find('td').eq(this.priceColumn).text()
      sum += Utils.parsePrice(priceText)
    }).then(() => {
      cy.get(this.totalPrice).invoke('text').then(totalText => {
        expect(Utils.parsePrice(totalText)).to.eq(sum)
      })
    })
  }

  deleteProduct(name) {
    cy.get(this.tableRows).then($rows => {
      const rowCount = $rows.length
      cy.get(this.tableBody).contains('tr', name).find('a').contains('Delete').click()
      cy.get(this.tableBody).find('tr').should('have.length.lessThan', rowCount)
    })
  }

  verifyCartEmpty() {
    cy.get(this.tableBody).find('tr').should('have.length', 0)
  }


  clickPlaceOrder() {
    this.placeOrderButton().click()
  }

}

export default new CartPage()
