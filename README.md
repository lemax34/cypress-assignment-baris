# Demoblaze E2E Test Suite

This project contains Cypress end-to-end tests for [demoblaze.com](https://www.demoblaze.com), covering the login and purchase flows for the laptop category.

## Prerequisites

- **Git** — [Download here](https://git-scm.com/downloads)
- **Node.js** (v18 or higher) — [Download here](https://nodejs.org/)
- **npm** (comes bundled with Node.js)

To verify your installation, open a terminal and run:

```bash
git --version
node -v
npm -v
```

All commands should print a version number.

## Setup

1. Clone this repository:

```bash
git clone <repository-url>
cd cypress-assignment-baris
```

2. Install dependencies:

```bash
npm install
```

This installs Cypress and all required packages.

## Running Tests

### Interactive Mode (Recommended for first run)

Opens the Cypress Test Runner with a visual UI where you can watch tests execute in a real browser:

```bash
npm run cy:open
```

1. Select **E2E Testing**
2. Choose a browser (Chrome recommended)
3. Click on a spec file to run it

### Headless Mode (CI-friendly)

Runs all tests in the terminal without opening a browser window:

```bash
npm run cy:run
```

### Run Specific Test Suites

```bash
npm run cy:run:login       # Login tests only
npm run cy:run:purchase    # Purchase flow tests only
```

## Project Structure

```
cypress/
├── components/                 # Shared UI components (modals, navigation bar)
│   ├── LoginModal.js           # Login modal interactions
│   ├── NavBar.js               # Top navigation bar (Home, Login, Cart, Logout)
│   └── OrderModal.js           # Place Order modal and purchase confirmation
├── e2e/                        # Test specifications
│   ├── login.cy.js             # Login flow tests (5 scenarios)
│   └── purchase.cy.js          # Purchase flow tests (6 scenarios)
├── fixtures/                   # Externalized test data
│   ├── user.json               # User credentials (valid, invalid, wrong password)
│   ├── checkout.json           # Purchase config (category, product count, billing info)
│   └── messages.json           # Expected alert and confirmation messages
├── pages/                      # Page Object Models
│   ├── HomePage.js             # Home page: category navigation, product selection
│   ├── ProductPage.js          # Product detail page: verification, add to cart
│   └── CartPage.js             # Cart page: product verification, total, deletion
└── support/
    ├── commands.js             # Custom Cypress command: loginViaUI
    ├── e2e.js                  # Support file entry point
    └── utils.js                # Shared utility class (DRY helpers)
```

## Test Coverage

### Login Tests (`login.cy.js`) — 5 tests

| Test | Scenario |
|------|----------|
| Invalid username | Non-existent user gets rejected with error alert |
| Valid credentials | Successful login shows welcome message in nav bar |
| Wrong password | Correct user, wrong password gets rejected with error alert |
| Empty fields | Submit without input shows validation alert |
| Logout | Login, then logout — verify session ends and nav bar resets |

### Purchase Flow (`purchase.cy.js`) — 6 tests

| Test | Scenario |
|------|----------|
| Product details | Navigate to Laptops → select product → verify name and price on detail page |
| Add to cart | Add product → navigate to cart → verify product name, price and total |
| Remove from cart | Add product → navigate to cart → delete it → verify cart is empty |
| Total after removal | Add 2 products → verify total → delete one → verify total recalculates |
| Full purchase flow | Add to cart → verify → place order → fill form → confirm → verify redirect to home |
| Multi-product purchase | Add 2 laptops → verify all in cart → complete purchase → verify redirect |

## Test Design & Approach

### Why These Scenarios

The assignment asks for **login and purchase flow** tests with a **tight deadline**, focusing on essential flows. I approached this from a user's perspective — breaking the full purchase journey into smaller, independently verifiable steps:

1. **Can the user browse and see correct product info?** (product details test)
2. **Can the user add items to the cart?** (add to cart test)
3. **Can the user manage the cart?** (remove from cart, total recalculation tests)
4. **Can the user complete a purchase?** (single and multi-product purchase tests)
5. **Can the user log in and out?** (login scenarios + logout test)

Each test covers a distinct piece of the flow, making failures easy to isolate and debug.

### Page Object Model (POM)

Every UI interaction is encapsulated in a page or component class. Test specs contain zero selectors — all DOM queries live in their respective page objects. If a selector changes on the site, only one file needs updating.

The project follows a strict structural convention:

- **`pages/`** — represent distinct URLs (`HomePage`, `ProductPage`, `CartPage`)
- **`components/`** — represent shared UI elements that appear across pages without changing the URL (`NavBar`, `LoginModal`, `OrderModal`)

### Keyword-Driven Approach

Test specs are written so that someone without technical or Cypress knowledge can understand the flow. Each step is a business-level action (keyword) rather than a low-level browser command. This way, business owners or QA managers can review test scenarios and understand exactly what is being tested:

```javascript
HomePage.navigateToCategory(checkout.category)
HomePage.selectFirstProduct().then(({ name, price }) => {
  ProductPage.addToCart(messages.product.addedToCart)
  NavBar.navigateToCart()
  CartPage.verifyProduct(name, price)
  CartPage.verifyTotal()
  CartPage.clickPlaceOrder()
  OrderModal.completePurchase(checkout.purchaseInfo, messages.purchase.thankYou)
  HomePage.verifyPageLoaded()
})
```

All Cypress-specific logic is abstracted away inside page objects and utility classes.

### Data-Driven Testing

Test data is separated from test logic by externalizing all values into fixture files. This means if the test environment changes (e.g., different credentials, a different product category, or updated alert messages), only the fixture files need updating — no changes to the test code itself.

- **`user.json`** — credentials for login scenarios (valid, invalid, wrong password)
- **`checkout.json`** — product category, count, and billing details for purchase tests
- **`messages.json`** — expected alert and confirmation messages

### Wait Strategy

Following ISTQB best practices, the suite avoids hard-coded waits entirely. Waits are handled through event-based mechanisms (API intercepts, DOM assertions) which provide reliable synchronization tied to actual application state rather than arbitrary timeouts.


## Observed Issues & Future Coverage

During testing, I identified the following issues on the site that would warrant bug tickets:

- **Credit card field accepts non-numeric characters** — the Place Order form allows letters and special characters in the card number field. This is a validation bug; the field should only accept numeric input.
- **No required field validation on Place Order form** — only name and credit card are checked; country, city, month, and year can be left empty.

These were intentionally **not** included as test scenarios because the assignment prioritizes essential flows under a tight deadline. With more time, I would add:
- Input validation tests for the order form
- Boundary testing (e.g., empty cart checkout, duplicate cart additions)
- Cross-category purchase scenarios (phones, monitors)

## AI Disclosure

AI tools (Cursor with Claude) were used as an assistant in this project for:
- Writing clean, maintainable code following best practices
- Debugging test failures and resolving timing issues
- Preparing the README documentation

The **project architecture** (Page Object Model, Keyword-Driven approach, data-driven fixture structure), **test scenario selection**, and **prioritization decisions** are my own work. I identified which flows to test based on the user journey, decided how to break the purchase flow into smaller verifiable steps, and determined what to prioritize given the tight deadline constraint.
