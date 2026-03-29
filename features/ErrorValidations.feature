Feature: Ecommerce validations
    @Validations
    Scenario Outline: Placing the order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username                 | password         |  
            | omysairam8991@gmail.com  | Ommsairam@3216   |
            | omysairam8990@gmail.com  | Omm.sairam@3216   |