Feature: DELETE product API

  Scenario Outline: Delete a product
    Given product id <productId>
    When I delete the product
    Then the API response status should be <status>

    Examples:
      | scenario | productId | status |
      | positive | 1         | 200    |
      | negative | 999999    | 404    |
