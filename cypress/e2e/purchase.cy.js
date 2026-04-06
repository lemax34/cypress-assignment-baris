import HomePage from '../pages/HomePage'
import ProductPage from '../pages/ProductPage'
import CartPage from '../pages/CartPage'
import NavBar from '../components/NavBar'
import OrderModal from '../components/OrderModal'

describe('Purchase Flow - Laptops', () => {

  let user
  let checkout
  let messages

  before(() => {
    cy.fixture('user').then((data) => { user = data })
    cy.fixture('checkout').then((data) => { checkout = data })
    cy.fixture('messages').then((data) => { messages = data })
  })

  beforeEach(() => {
    cy.session('login-session', () => {
      cy.loginViaUI(user.validUser)
    })
    HomePage.visit()
  })

  it('should show correct product details on product detail page', () => {
    HomePage.navigateToCategory(checkout.category)
    HomePage.selectFirstProduct().then(({ name, price }) => {
      ProductPage.verifyProductDetails(name, price)
    })
  })

  it('should add a product to the cart', () => {
    HomePage.navigateToCategory(checkout.category)
    HomePage.selectFirstProduct().then(({ name, price }) => {
      ProductPage.addToCart(messages.product.addedToCart)
      NavBar.navigateToCart()
      CartPage.verifyProduct(name, price)
      CartPage.verifyTotal()
      CartPage.deleteProduct(name)
    })
  })

  it('should remove a product from the cart', () => {
    HomePage.navigateToCategory(checkout.category)
    HomePage.selectFirstProduct().then(({ name, price }) => {
      ProductPage.addToCart(messages.product.addedToCart)
      NavBar.navigateToCart()
      CartPage.verifyProduct(name, price)
      CartPage.deleteProduct(name)
      CartPage.verifyCartEmpty()
    })
  })

  it('should update total after removing a product', () => {
    HomePage.navigateToCategory(checkout.category)
    HomePage.addMultipleProductsToCart(checkout.productCount, checkout.category, messages.product.addedToCart).then((products) => {
      NavBar.navigateToCart()
      CartPage.verifyProducts(products)
      CartPage.verifyTotal()
      CartPage.deleteProduct(products[0].name)
      CartPage.verifyTotal()
    })
  })

  it('should complete the full purchase flow', () => {
    HomePage.navigateToCategory(checkout.category)
    HomePage.selectFirstProduct().then(({ name, price }) => {
      ProductPage.addToCart(messages.product.addedToCart)
      NavBar.navigateToCart()
      CartPage.verifyProduct(name, price)
      CartPage.verifyTotal()
      CartPage.clickPlaceOrder()
      OrderModal.waitForModal()
      OrderModal.completePurchase(checkout.purchaseInfo, messages.purchase.thankYou)
      HomePage.verifyPageLoaded()
    })
  })

  it('should complete purchase with multiple products', () => {
    HomePage.navigateToCategory(checkout.category)
    HomePage.addMultipleProductsToCart(checkout.productCount, checkout.category, messages.product.addedToCart).then((products) => {
      NavBar.navigateToCart()
      CartPage.verifyProducts(products)
      CartPage.verifyTotal()
      CartPage.clickPlaceOrder()
      OrderModal.waitForModal()
      OrderModal.completePurchase(checkout.purchaseInfo, messages.purchase.thankYou)
      HomePage.verifyPageLoaded()
    })
  })

})
