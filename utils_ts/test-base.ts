
import { test as baseTest, expect } from '@playwright/test';
interface TestDataForOrder {
    username:string;
    password:string;
    productName:string;
}
export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>(
    {
        testDataForOrder: {
            username: "omysairam8991@gmail.com",
            password: "Ommsairam@3216",
            productName: "iphone 13 pro"
        }
    })
