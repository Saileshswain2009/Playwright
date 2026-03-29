Feature: Ecommerce validations
    @Regression
    Scenario: Placing the order
        Given a login to Ecommerce application with "omysairam8991@gmail.com" and "Ommsairam@3216"
        When Add "iphone 13 pro" to cart
        Then Verify "iphone 13 pro" is displayed in the Cart
        When Enter valid details and Place the order
        Then Verify order in present in the OrderHistory

    @Validations
    Scenario Outline: Placing the order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username                | password        |
            | omysairam8991@gmail.com | Ommsairam@3216  |
            | omysairam8990@gmail.com | Omm.sairam@3216 |