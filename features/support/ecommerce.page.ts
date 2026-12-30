import { After, Before, setDefaultTimeout } from "@cucumber/cucumber";
import type { IWorld } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import {
  request,
  type APIRequestContext,
  type APIResponse
} from "playwright";

interface ApiResponseBody {
  id?: number;
  title?: string;
  price?: number;
  isDeleted?: boolean;
}

export class EcommercePage {
  private productId: number | undefined;
  private createProductRequest: { title: string; price: number } | undefined;
  private productUpdateRequest: { title: string; price: number } | undefined;
  private productPatchRequest: { price: number } | undefined;
  private response: APIResponse | undefined;
  private responseBody: ApiResponseBody | null | undefined;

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

  setCreateProductRequest(title: string, price: number): void {
    this.createProductRequest =
      title === "malformed" ? undefined : { title, price };
  }

  async createProduct(): Promise<void> {
    if (!this.createProductRequest) {
      await this.readResponse(
        this.request.post("/products/add", {
          headers: { "Content-Type": "application/json" },
          data: "{ invalid"
        })
      );
      return;
    }

    await this.readResponse(
      this.request.post("/products/add", { data: this.createProductRequest })
    );
  }

  setProductUpdateRequest(title: string, price: number): void {
    this.productUpdateRequest = { title, price };
  }

  async replaceProduct(): Promise<void> {
    const productId = this.getProductId();
    const body = this.productUpdateRequest;
    if (!body) {
      throw new Error("Set the product update request before replacing a product.");
    }
    await this.readResponse(
      this.request.put(`/products/${productId}`, { data: body })
    );
  }

  setProductPatchRequest(price: number): void {
    this.productPatchRequest = { price };
  }

  async patchProduct(): Promise<void> {
    const productId = this.getProductId();
    const body = this.productPatchRequest;
    if (!body) {
      throw new Error("Set the product patch request before updating a product.");
    }
    await this.readResponse(
      this.request.patch(`/products/${productId}`, { data: body })
    );
  }

  async deleteProduct(): Promise<void> {
    await this.readResponse(
      this.request.delete(`/products/${this.getProductId()}`)
    );
  }

  assertResponseStatus(expectedStatus: number): void {
    assert.equal(this.getResponse().status(), expectedStatus);
  }

  assertProductId(expectedProductId: number): void {
    assert.equal(this.getResponseBody().id, expectedProductId);
  }

  private async readResponse(responsePromise: Promise<APIResponse>): Promise<void> {
    this.response = await responsePromise;
    const text = await this.response.text();
    if (!text) {
      this.responseBody = null;
      return;
    }

    try {
      this.responseBody = JSON.parse(text) as ApiResponseBody;
    } catch {
      this.responseBody = null;
    }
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

  private getProductId(): number {
    if (this.productId === undefined) {
      throw new Error("Set a product id before using the product.");
    }
    return this.productId;
  }
}

export interface ApiContext extends IWorld {
  requestContext: APIRequestContext;
  ecommercePage: EcommercePage;
}

const baseURL = process.env.API_BASE_URL ?? "https://dummyjson.com";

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
