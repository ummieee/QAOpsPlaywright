Feature: Ecommerce Test
    @Regression
    Scenario: Placing the order
        Given login to the Ecommerce application "<username>" and "<password>"
        When add "ZARA COAT 3" to the cart
        Then Verify the "ZARA COAT 3" is diaplyed in the cart
        When Enter the valid details and place the order for user "ukumeshnaik@gmail.com"
        Then Verify the orderid is present in the orders history

        Examples:
            | username              | password   |
            | ukumeshnaik@gmail.com | Umesh@9632 |
            | umesh                 | umesh      |


    Scenario: testing errors for ecommerce2
        Given login to the Ecommerce2 application "ukumeshna@gmail.com" and "Umesh@9632"
#Then verify error message is displayed