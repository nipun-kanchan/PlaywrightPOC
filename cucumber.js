module.exports = {
  default: {
    requireModule: ["tsx/cjs"],
    require: ["features/**/*.ts"],
    paths: ["features/**/*.feature"],
    format: [
      "progress",
      "json:reports/cucumber-json/cucumber.json"
    ]
  },
  "get-product": {
    requireModule: ["tsx/cjs"],
    require: ["features/**/*.ts"],
    paths: ["features/get-product.feature"],
    format: [
      "progress",
      "json:reports/cucumber-json/cucumber.json"
    ]
  },
  "post-product": {
    requireModule: ["tsx/cjs"],
    require: ["features/**/*.ts"],
    paths: ["features/post-product.feature"],
    format: [
      "progress",
      "json:reports/cucumber-json/cucumber.json"
    ]
  },
  "put-product": {
    requireModule: ["tsx/cjs"],
    require: ["features/**/*.ts"],
    paths: ["features/put-product.feature"],
    format: [
      "progress",
      "json:reports/cucumber-json/cucumber.json"
    ]
  },
  "patch-product": {
    requireModule: ["tsx/cjs"],
    require: ["features/**/*.ts"],
    paths: ["features/patch-product.feature"],
    format: [
      "progress",
      "json:reports/cucumber-json/cucumber.json"
    ]
  },
  "delete-product": {
    requireModule: ["tsx/cjs"],
    require: ["features/**/*.ts"],
    paths: ["features/delete-product.feature"],
    format: [
      "progress",
      "json:reports/cucumber-json/cucumber.json"
    ]
  }
};
