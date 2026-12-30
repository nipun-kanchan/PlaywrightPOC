Feature: E-commerce products and cart
  As a shopper
  I want to view products and add them to my cart
  So that I can verify common e-commerce API behavior

  Scenario: Retrieve product details
    Given product id 1
    When I request the product details
    Then the API response status should be 200
    And the response should contain product id 1

  Scenario: Add a product to the cart
    Given user 1 wants product 1 with quantity 2
    When I add the product to the cart
    Then the API response status should be 201
    And the cart response should contain product 1 with quantity 2 for user 1
