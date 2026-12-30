Feature: POST product API

  Scenario Outline: Create a product
    Given product title "<title>" and price <price>
    When I create the product
    Then the API response status should be <status>

    Examples:
      | scenario | title        | price | status |
      | positive | Test Product | 25    | 201    |
      | negative | malformed    | 0     | 400    |
