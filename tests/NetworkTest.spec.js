const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require('../utils/APIUtils');
const loginPayLoad = { userEmail: "saileshswain2009@gmail.com", userPassword: "Ommsairam@0" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" };
let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://rahulshettyacademy.com',
    // TEMP: Use only in test environments if your corporate proxy breaks TLS.
    ignoreHTTPSErrors: true,

    extraHTTPHeaders: {
      'accept': '*/*',
      'content-type': 'application/json'
    },
  });

  // If you are behind a proxy, configure it instead of disabling TLS:
  // proxy: { server: process.env.HTTPS_PROXY || process.env.HTTP_PROXY }
  //const apiUtils=new APiUtils(apiContext,loginPayLoad);
  const apiUtils = new APiUtils(apiContext, loginPayLoad);
  response = await apiUtils.createOrder(orderPayLoad);
});
test.beforeEach(() => { });

//create order is success
test('Place the order', async ({ page }) => {
  // const APiUtils=new APiUtils(apiContext);
  // const orderId=createOrder(orderPayLoad);
  page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, response.token);
  const email = "omysairam8991@gmail.com";
  const productName = "iphone 13 pro";
  const products = page.locator(".card-body");
  
// Intercept and fulfill directly (no upstream network call)
  const ordersUrlRe = /https:\/\/rahulshettyacademy\.com\/api\/ecom\/order\/get-orders-for-customer\/.*/;

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    
    await page.route(ordersUrlRe,async route => {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakePayLoadOrders);
      route.fulfill(
        {
          response,
          body,
          status: 200,

          headers: {
            'content-type': 'application/json; charset=utf-8',
            'access-control-allow-origin': '*',
          },
          body: JSON.stringify(fakePayLoadOrders),
        });
      //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end
    }));
    
  //Deterministic wait for the mocked response
  await Promise.all([
    page.waitForResponse(res => ordersUrlRe.test(res.url()) && res.status() === 200),
    page.locator("button[routerlink*='myorders']").click(),
  ]);

  // await page.locator("button[routerlink*='myorders']").click();
  // await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")

  console.log(await page.locator(".mt-4").textContent());
  

  //  await page.locator(".table-bordered tbody tr").first().waitFor();
  //  const rows=page.locator(".table-bordered tbody tr");
  //  const rowCount=await rows.count();
  //  for(let i=0;i<rowCount;i++)
  //  {
  //   const rowOrderId=await rows.nth(i).locator("th").textContent();
  //   if(response.orderId.includes(rowOrderId))
  //   {
  //       await rows.nth(i).locator("button").first().click();
  //       break;
  //   }
  //  }

  // const orderIdDetails=await page.locator(".col-text").textContent();
  //  const orderIdDetails = await page.locator(".col-text").textContent();
  //   await page.pause();
  //  expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
  //await page.pause();
});
