import { Given, Then, When } from "@cucumber/cucumber";
import type { ApiContext } from "../support/ecommerce.page";

Given("product id {int}", function (
  this: ApiContext,
  productId: number
) {
  this.ecommercePage.setProductId(productId);
});

Given(
  "product title {string} and price {int}",
  function (this: ApiContext, title: string, price: number) {
    this.ecommercePage.setCreateProductRequest(title, price);
  }
);

Given(
  "product id {int} with title {string} and price {int}",
  function (
    this: ApiContext,
    productId: number,
    title: string,
    price: number
  ) {
    this.ecommercePage.setProductId(productId);
    this.ecommercePage.setProductUpdateRequest(title, price);
  }
);

Given(
  "product id {int} with price {int}",
  function (this: ApiContext, productId: number, price: number) {
    this.ecommercePage.setProductId(productId);
    this.ecommercePage.setProductPatchRequest(price);
  }
);

When("I request the product details", async function (this: ApiContext) {
  await this.ecommercePage.fetchProduct();
});

When("I create the product", async function (this: ApiContext) {
  await this.ecommercePage.createProduct();
});

When("I replace the product with PUT", async function (this: ApiContext) {
  await this.ecommercePage.replaceProduct();
});

When("I update the product with PATCH", async function (this: ApiContext) {
  await this.ecommercePage.patchProduct();
});

When("I delete the product", async function (this: ApiContext) {
  await this.ecommercePage.deleteProduct();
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


