Feature: PUT product API

  Scenario Outline: Replace a product
    Given product id <productId> with title "<title>" and price <price>
    When I replace the product with PUT
    Then the API response status should be <status>

    Examples:
      | scenario | productId | title           | price | status |
      | positive | 1         | Updated Product | 30    | 200    |
      | negative | 999999    | Updated Product | 30    | 404    |
