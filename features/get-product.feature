Feature: GET product API

  Scenario Outline: Get a product
    Given product id <productId>
    When I request the product details
    Then the API response status should be <status>

    Examples:
      | scenario | productId | status |
      | positive | 1         | 200    |
      | negative | 999999    | 404    |
