import{test,expect} from '@playwright/test'
test('login flow', async ({page}) => {
  
// Login Data

const users =[
    {userid:'standard_user', password:'secret_sauce', loginsuccess:true},
    {userid:'locked_out_user', password:'secret_sauce', loginsuccess:true},
    {userid:'problem_user', password:'secret_sauce', loginsuccess:true},
    {userid:'performance_glitch_user', password:'secret_sauce', loginsuccess:true},
    {userid:'error_user', password:'secret_sauce', loginsuccess:true},
    {userid:'visual_user', password:'secret_sauce', loginsuccess:true}
] 

//Login 

for(const user of users)
{
//Launch Page
await page.goto("https://www.saucedemo.com/");
await page.locator('[name="user-name"]').fill(`${user.userid}`);
await page.locator('[name="password"]').fill(`${user.password}`);
await page.locator('[name="login-button"]').click();

//expect({page}).
}


});