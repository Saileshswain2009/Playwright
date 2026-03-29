const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataForOrder: {
            username: "omysairam8991@gmail.com",
            password: "Ommsairam@3216",
            productName: "iphone 13 pro"
        }
    })
