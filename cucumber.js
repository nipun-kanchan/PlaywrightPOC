module.exports = {
  default: {
    requireModule: ["tsx/cjs"],
    require: ["features/**/*.ts"],
    paths: ["features/**/*.feature"],
    format: [
      "progress",
      "json:reports/cucumber-json/cucumber.json",
      "html:reports/cucumber.html",
      "junit:reports/junit.xml",
      "allure-cucumberjs/reporter"
    ]
  }
};
