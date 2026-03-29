const {test, expect}=require('@playwright/test');

test('Login Playwright test',async ({page})=>
{
    const productName="iphone 13 pro";
    const products = page.locator(".card-body");
    const email="omysairam8991@gmail.com";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").type("Ommsairam@3216");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles=await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count=await products.count();
    for(let i=0;i<count;i++)
        {
            if(await products.nth(i).locator("b").textContent()===productName)
            {
                //add to cart
                await products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }    
        //await page.pause();
         await page.locator("[routerlink*='cart']").click();
   //await page.pause();
 
   await page.locator("div li").first().waitFor();
   //await page.pause();
   const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
   //await page.pause();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();
 
  await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) 
    {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") 
        {
         await dropdown.locator("button").nth(i).click();
         break;
        }
    }
    //await page.pause();
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   //await page.pause();
   console.log(orderId);
  
   //await page.locator("text=  ORDERS").click();
   await page.locator("button[routerlink*='myorders']").click();
    await page.pause();
   await page.locator(".table-bordered tbody tr").first().waitFor();
   const rows=page.locator(".table-bordered tbody tr");
   const rowCount=await rows.count();
   for(let i=0;i<rowCount;i++)
   {
    const rowOrderId=await rows.nth(i).locator("th").textContent();
    if(orderId.includes(rowOrderId))
    {
        await rows.nth(i).locator("button").first().click();
        break;
    }
   }
  
  // const orderIdDetails=await page.locator(".col-text").textContent();
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
    //await page.pause();
});
