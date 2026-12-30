import { Given, Then, When } from "@cucumber/cucumber";
import type { ApiContext } from "../support/ecommerce.page";

Given("product id {int}", function (
  this: ApiContext,
  productId: number
) {
  this.ecommercePage.setProductId(productId);
});

When("I request the product details", async function (this: ApiContext) {
  await this.ecommercePage.fetchProduct();
});

Then(
  "the API response status should be {int}",
  function (this: ApiContext, expectedStatus: number) {
    this.ecommercePage.assertResponseStatus(expectedStatus);
  }
);

Then(
  "the response should contain product id {int}",
  function (this: ApiContext, expectedProductId: number) {
    this.ecommercePage.assertProductId(expectedProductId);
  }
);

Given(
  "user {int} wants product {int} with quantity {int}",
  function (
    this: ApiContext,
    userId: number,
    productId: number,
    quantity: number
  ) {
    this.ecommercePage.setCartRequest(userId, productId, quantity);
  }
);

When("I add the product to the cart", async function (this: ApiContext) {
  await this.ecommercePage.addProductToCart();
});

Then(
  "the cart response should contain product {int} with quantity {int} for user {int}",
  function (
    this: ApiContext,
    productId: number,
    quantity: number,
    userId: number
  ) {
    this.ecommercePage.assertCartContainsProduct(userId, productId, quantity);
  }
);
