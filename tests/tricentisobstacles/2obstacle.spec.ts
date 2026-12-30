import {test,expect}  from '@playwright/test'

test ('twins', async ({page})=>{

await page.goto("https://obstaclecourse.tricentis.com/Obstacles/12952/");
await page.getByRole("link",{name:"I am the one!"}).last().click();

await page.waitForTimeout(10000);
})