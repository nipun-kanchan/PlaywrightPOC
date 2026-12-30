# E-commerce API BDD Automation POC

A small API automation example using TypeScript, Cucumber (Gherkin), and
Playwright's API request client. It tests product lookup and cart creation against
[FakeStoreAPI](https://fakestoreapi.com), a free fake e-commerce REST API for
testing and prototyping.

## Requirements

- Node.js 22.18 or newer
- npm
- Network access to FakeStoreAPI when running the scenarios

## Run it

```powershell
npm install
npm run typecheck
npm test
```

By default, the scenarios use `https://fakestoreapi.com`. Point the same tests at
another compatible API by setting `API_BASE_URL` before running them:

```powershell
$env:API_BASE_URL = "https://your-api.example"
npm test
```

## Reports

`npm test` runs Cucumber and generates all reports. It produces:

- Cucumber progress in the terminal
- `reports/cucumber.html`
- `reports/cucumber-json/cucumber.json`
- `reports/junit.xml`
- `reports/allure-report/index.html`
- `reports/multi-report/index.html`

Open the dashboard with:

```powershell
Start-Process .\reports\multi-report\index.html
```

Open the Allure report through Allure's local report server (don't open
`index.html` directly from the file system, because browser file restrictions
can leave the report loading indefinitely):

```cmd
npm run allure:open
```

Allure results are also written to the ignored `allure-results` folder.

## Reuse and layout

- `features/product-cart.feature` describes product and cart behavior in Gherkin.
- `features/step-definitions/ecommerce.steps.ts` delegates Gherkin steps to the
  e-commerce page object.
- `features/support/ecommerce.page.ts` contains product/cart workflows,
  response assertions, and the per-scenario request-context lifecycle.
  `API_BASE_URL` is configurable without changing the scenarios.

FakeStoreAPI is for practice and prototyping, not a production marketplace or
payment service. Its POST endpoints are intended for test data, not real orders.
