import{test,expect} from '@playwright/test'
test('Non recorded first playwright test', async ({page}) =>
{
  await page.goto("https://www.saucedemo.com");
  //Login 
  //await page.getByTestId('user-name').fill('standard_user');
  await page.locator('id=user-name').fill('standard_user');
  await page.locator('id=password').fill('secret_sauce');
  await page.locator('id=login-button').click();
  //Add to cart
  await page.locator('id=add-to-cart-sauce-labs-backpack').click();
  //Capture the amount
  const val = await page.locator('id=add-to-cart-sauce-labs-backpack').locator[('data-test="inventory-item-price")].innerText();
  console.log(val);
  
  await page.locator('data-test=shopping-cart-link').click();
  //Click on Checkout
  await page.locator('id=checkout').click();
  //Input Data
  await page.locator('id=first-name').fill('Abhi');
  await page.locator('id=last-name').fill('Singh');
  await page.locator('id=postal-code').fill('400001');
  await page.locator('id=continue').click();
  //Click on Finish
  await page.locator('id=finish').click();
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
}


)