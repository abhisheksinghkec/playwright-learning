import {test,expect} from '@playwright/test'

test('IDsarenoteverything', async ({page})=>
    {
    //Open Website
    await page.goto("https://obstaclecourse.tricentis.com/Obstacles/22505/");

    await page.locator('id=clickMeBtn').click();
    await page.waitForTimeout(10000);

    })