Feature: PATCH product API

  Scenario Outline: Update a product
    Given product id <productId> with price <price>
    When I update the product with PATCH
    Then the API response status should be <status>

    Examples:
      | scenario | productId | price | status |
      | positive | 1         | 35    | 200    |
      | negative | 999999    | 35    | 404    |
