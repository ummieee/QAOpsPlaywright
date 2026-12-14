# GreenKart E2E Test Plan

## Application Overview

Plan for end-to-end testing of the GreenKart demo at https://rahulshettyacademy.com/seleniumPractise/#/. The plan covers product discovery, quantity and cart totals, checkout, order confirmation, promo-code rejection, and the Top Deals table. Run each scenario independently in a fresh browser context with an empty cart and no retained search/filter state. The visible UI currently spells Brocolli as shown in the catalog; use displayed labels rather than correcting the spelling. Expected order totals below use current displayed catalog prices and should be updated if the demo data changes. Success means every listed outcome is observed; failure means a required action is blocked unexpectedly, displayed data/totals are inconsistent, or an expected validation/result is missing.

## Test Scenarios

### 1. Core shopping and checkout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Complete a multi-item purchase from catalog through confirmation

**File:** `tests/greenkart/complete-order.spec.ts`

**Steps:**
  1. Precondition: open the GreenKart home route in a fresh browser context and confirm the cart is empty (Items: 0, Price: 0).
    - expect: The product catalog is displayed and no items are in the cart.
  2. On the Brocolli - 1 Kg product card, increase quantity from 1 to 2, then click ADD TO CART; on the Apple - 1 Kg card, leave quantity at 1 and click ADD TO CART.
    - expect: The cart summary reflects 3 total units and the current expected total of ₹312 (2 × ₹120 plus 1 × ₹72).
  3. Open Cart and choose PROCEED TO CHECKOUT.
    - expect: The checkout table contains Brocolli - 1 Kg with quantity 2 and line total 240, and Apple - 1 Kg with quantity 1 and line total 72.
    - expect: Total Amount and Total After Discount both equal 312 before any discount; Discount is 0%.
  4. Click Place Order to open the country step, select India, check the Terms & Conditions checkbox, and click Proceed.
    - expect: The page shows the order placed successfully confirmation.
    - expect: The user is redirected to the home page after the confirmation interval, or a Home link is available to return to the catalog.

#### 1.2. Block checkout until terms are accepted

**File:** `tests/greenkart/checkout-terms-validation.spec.ts`

**Steps:**
  1. Precondition: start in a fresh browser context with an empty cart; add one catalog product, open Cart, proceed to checkout, and click Place Order.
    - expect: The Choose Country step is displayed with a country selector, an unchecked Terms & Conditions checkbox, and a Proceed button.
  2. Leave Terms & Conditions unchecked and click Proceed.
    - expect: Order submission is blocked and the country step remains open.
    - expect: The page displays the inline message 'Please accept Terms & Conditions - Required'.
  3. Check Terms & Conditions, select India, and click Proceed.
    - expect: The order is accepted and a successful order confirmation is shown.

### 2. Catalog and cart behavior

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search the catalog for matches and handle no results

**File:** `tests/greenkart/product-discovery.spec.ts`

**Steps:**
  1. Precondition: open the home route in a fresh browser context with no search filter applied.
    - expect: The product search field and catalog are visible.
  2. Enter Carrot in the Search for Vegetables and Fruits field.
    - expect: Only the matching Carrot - 1 Kg product is shown.
  3. Replace the query with zzzz-no-such-product.
    - expect: No product cards are shown.
    - expect: The page displays 'Sorry, no products matched your search!' and suggests entering a different keyword.
  4. Clear the search field.
    - expect: The full product catalog is restored.

#### 2.2. Prevent product quantity from decrementing below one

**File:** `tests/greenkart/quantity-boundary.spec.ts`

**Steps:**
  1. Precondition: open the home route in a fresh browser context and locate the first product with its default quantity set to 1.
    - expect: The product quantity control starts at 1.
  2. Click the decrement control once.
    - expect: The quantity remains 1 and does not become zero or negative.
  3. Increase the quantity twice and then decrement once.
    - expect: The quantity controls update consistently and display 2.

### 3. Cart promotions

**Seed:** `tests/seed.spec.ts`

#### 3.1. Reject an invalid promo code without changing cart totals

**File:** `tests/greenkart/promo-code-validation.spec.ts`

**Steps:**
  1. Precondition: start in a fresh browser context with an empty cart; add Brocolli - 1 Kg at quantity 1, open Cart, and proceed to checkout.
    - expect: The checkout contains one Brocolli - 1 Kg row, with Total Amount 120 and Total After Discount 120.
  2. Enter NOT-A-REAL-CODE in Enter promo code and click Apply; wait until the Applying ... state has finished.
    - expect: The page displays 'Invalid code ..!'.
    - expect: Discount remains 0%, Total Amount remains 120, and Total After Discount remains 120.
    - expect: The cart contents are retained and Place Order remains available.

### 4. Top Deals

**Seed:** `tests/seed.spec.ts`

#### 4.1. Search, sort, change page size, and paginate deals

**File:** `tests/greenkart/top-deals-table.spec.ts`

**Steps:**
  1. Precondition: open the Top Deals route (#/offers) in a fresh browser context with no active table search.
    - expect: The deals table shows columns Veg/fruit name, Price, and Discount price.
    - expect: The Page size selector offers 5, 10, and 20; the table initially displays a page of deals and pagination controls.
  2. Enter Strawberry in the Search field.
    - expect: The table filters to the Strawberry row and its corresponding price and discount price.
  3. Clear the search, activate the Veg/fruit name column header, and inspect the sorted rows and sort status.
    - expect: The table sort order changes and the status text identifies the active sort direction.
  4. Set Page size to 10, then use Next and Previous pagination controls.
    - expect: The selected page size is 10 and up to 10 rows are shown on a page.
    - expect: Next and Previous move between pages, and the current-page indicator updates accordingly.
  5. Enter a query that matches no deal.
    - expect: No deal rows match the query and the table does not show unrelated records as search results.
