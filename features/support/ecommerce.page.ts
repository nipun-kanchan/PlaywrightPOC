import { After, Before, setDefaultTimeout } from "@cucumber/cucumber";
import type { IWorld } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import {
  request,
  type APIRequestContext,
  type APIResponse
} from "playwright";

interface CartProduct {
  id?: number;
  productId?: number;
  quantity: number;
}

interface ApiResponseBody {
  id: number;
  userId?: number;
  products?: CartProduct[];
}

interface CartRequest {
  userId: number;
  productId: number;
  quantity: number;
}

export class EcommercePage {
  private productId: number | undefined;
  private cartRequest: CartRequest | undefined;
  private response: APIResponse | undefined;
  private responseBody: ApiResponseBody | undefined;

  constructor(private readonly request: APIRequestContext) {}

  setProductId(productId: number): void {
    this.productId = productId;
  }

  async fetchProduct(): Promise<void> {
    if (this.productId === undefined) {
      throw new Error("Set a product id before requesting product details.");
    }

    await this.readResponse(this.request.get(`/products/${this.productId}`));
  }

  setCartRequest(userId: number, productId: number, quantity: number): void {
    this.cartRequest = { userId, productId, quantity };
  }

  async addProductToCart(): Promise<void> {
    const cartRequest = this.getCartRequest();
    await this.readResponse(
      this.request.post("/carts", {
        data: {
          userId: cartRequest.userId,
          products: [
            { id: cartRequest.productId, quantity: cartRequest.quantity }
          ]
        }
      })
    );
  }

  assertResponseStatus(expectedStatus: number): void {
    assert.equal(this.getResponse().status(), expectedStatus);
  }

  assertProductId(expectedProductId: number): void {
    assert.equal(this.getResponseBody().id, expectedProductId);
  }

  assertCartContainsProduct(
    expectedUserId: number,
    expectedProductId: number,
    expectedQuantity: number
  ): void {
    const cart = this.getResponseBody();
    assert.equal(cart.userId, expectedUserId);
    assert.ok(cart.products, "Cart response should contain products.");

    const product = cart.products.find(
      ({ id, productId }) => (productId ?? id) === expectedProductId
    );
    assert.ok(
      product,
      `Cart request should contain product ${expectedProductId}.`
    );
    assert.equal(product.quantity, expectedQuantity);
  }

  private async readResponse(responsePromise: Promise<APIResponse>): Promise<void> {
    this.response = await responsePromise;
    this.responseBody = await this.response.json();
  }

  private getResponse(): APIResponse {
    if (!this.response) {
      throw new Error("Send an API request before checking its response.");
    }

    return this.response;
  }

  private getResponseBody(): ApiResponseBody {
    if (!this.responseBody) {
      throw new Error("Send an API request before checking its response.");
    }

    return this.responseBody;
  }

  private getCartRequest(): CartRequest {
    if (!this.cartRequest) {
      throw new Error("Set the cart request before adding a product.");
    }

    return this.cartRequest;
  }
}

export interface ApiContext extends IWorld {
  requestContext: APIRequestContext;
  ecommercePage: EcommercePage;
}

const baseURL = process.env.API_BASE_URL ?? "https://fakestoreapi.com";

setDefaultTimeout(15000);

Before<ApiContext>(async function (this: ApiContext) {
  this.requestContext = await request.newContext({
    baseURL,
    extraHTTPHeaders: {
      Accept: "application/json"
    }
  });
  this.ecommercePage = new EcommercePage(this.requestContext);
});

After<ApiContext>(async function (this: ApiContext) {
  await this.requestContext?.dispose();
});
