import("multiple-cucumber-html-reporter").then((module) => {
  module.generate({
    jsonDir: "reports/cucumber-json",
    reportPath: "reports/multi-report",
    openReportInBrowser: true,
    saveCollectedJSON: true,
    pageFooter: '<p align="center">This is Run Team Automation Report</p>',
    pageTitle: "Playwright API report Demo",
    reportName: "Playwright API report Demo",
    displayDuration: true,
    metadata: {
      browser: {
        name: "chrome",
        version: "120"
      },
      device: "Local test machine",
      platform: {
        name: "ios",
        version: "16.04"
      }
    }
  });
});
