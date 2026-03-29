const {test, expect}=require('@playwright/test');

// test.only('Login Playwright test',async ({browser})=>
// {
//     const context=await browser.newContext();
//     const page=await context.newPage();
//     const userName=page.locator("input[placeholder='email@example.com']");
//     const pwd=page.locator("#userPassword");
//     const login=page.locator("#login");
//     const ProductTitle=page.locator("div[class='container'] [class='row'] b");
//     await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//     await page.locator("//a[text()='Register here']").click();
//     await page.locator("#firstName").fill("Saiswain");
//     await page.locator("input[formcontrolname='lastName']").fill("Kumar");
//     await userName.fill("ogsairamgod8991039710901@gmail.com");
//     //const userid=await userName.textContent();
//     const userid=await userName.inputValue();
//     console.log(userid);
//     await page.locator("#userMobile").fill("9861095924");
//   const occupationSelect = page.locator('select[formcontrolname="occupation"]');
//   await expect(occupationSelect).toBeVisible();
//   const occupationOptionsLocator = occupationSelect.locator('option');
//   const occupationList = await occupationOptionsLocator.allTextContents();
//   console.log('Occupation options:', occupationList);
//   // ---- Then select "Engineer" ----
//   // Preferred: select by label (visible text)
//   await occupationSelect.selectOption({ label: 'Engineer' });
//   await page.locator("input[value='Male']").click();
//  await pwd.fill("Ommsairamg@0100396107017");
//    //const password=await pwd.textContent();
//    const password=await pwd.inputValue();
//    console.log(password);
//   await page.locator("#confirmPassword").fill("Ommsairamg@0100396107017");
//   await page.locator("input[type='checkbox']").click();
//   await page.locator("input[value='Register']").click();
//   const {test, expect}=require('@playwright/test');

test('Login Playwright test',async ({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    const userName=page.locator("input[placeholder='email@example.com']");
    const pwd=page.locator("#userPassword");
    const login=page.locator("#login");
    const ProductTitle=page.locator("div[class='container'] [class='row'] b");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("//a[text()='Register here']").click();
    await page.locator("#firstName").fill("Saiswain");
    await page.locator("input[formcontrolname='lastName']").fill("Kumar");
    await userName.fill("omysairam8991@gmail.com");
    //const userid=await userName.textContent();
    const userid=await userName.inputValue();
    console.log(userid);
    await page.locator("#userMobile").fill("9861095924");
  const occupationSelect = page.locator('select[formcontrolname="occupation"]');
  await expect(occupationSelect).toBeVisible();
  const occupationOptionsLocator = occupationSelect.locator('option');
  const occupationList = await occupationOptionsLocator.allTextContents();
  console.log('Occupation options:', occupationList);
  // ---- Then select "Engineer" ----
  // Preferred: select by label (visible text)
  await occupationSelect.selectOption({ label: 'Engineer' });
  await page.locator("input[value='Male']").click();
 await pwd.fill("Ommsairam@3216");
   //const password=await pwd.textContent();
   const password=await pwd.inputValue();
   console.log(password);
  await page.locator("#confirmPassword").fill("Ommsairam@3216");
  await page.locator("input[type='checkbox']").click();
  await page.locator("input[value='Register']").click();
  await login.click();
  await login.click();
  await userName.fill(userid);
  await pwd.fill(password);
  await login.click();
console.log(await ProductTitle.nth(0).textContent());
await expect(login).toBeVisible({ timeout: 10000 });
  //await login.click();
  //await login.click();
  await userName.fill(userid);
  await pwd.fill(password);
  await login.click();
console.log(await ProductTitle.nth(0).textContent());
});
