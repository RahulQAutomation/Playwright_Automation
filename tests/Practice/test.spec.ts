import {test,expect} from '@playwright/test';
import { TestLogger } from '../../helpers/index';

test("Login From", async ({page})=>{

await page.goto("https://playwright-playground.com/forms/login");
await expect(page).toHaveURL("https://playwright-playground.com/forms/login");
await page.getByLabel("username").fill("TedBuckland");
await page.getByLabel("password").fill("Alligator3");
await page.getByRole("button",{name:"Login"}).click();
await TestLogger.testPass("test pass");

});

test('download file', async ({page})=>{

    await page.goto('https://playwright-playground.com/forms/file-download');
    const downloadpromise = page.waitForEvent('download');
    await page.getByRole('link', {name: 'Download sample report'}).click();
    const download = await downloadpromise
    await expect(download.suggestedFilename()).toBe('sample-report.txt');

});

test('Verify all links under Connect with Us section', async ({ page }) => {

    await page.goto('https://www.amazon.in/');

    // Locate the footer column using its heading
    const connectWithUs = page.locator(
        '#navFooter .navFooterLinkCol'
    ).filter({
        has: page.getByRole('heading', {
            name: 'Connect with Us',
            exact: true
        })
    });

    // Get all links inside Connect with Us
    const links = connectWithUs.locator('ul li a');

    // Verify at least one link exists
    await expect(links.first()).toBeVisible();

    // Get the total number of links dynamically
    const count = await links.count();

    console.log('Total links:', count);

    // Validate every link
    for (let i = 0; i < count; i++) {

        const link = links.nth(i);

        // Verify link is visible
        await expect(link).toBeVisible();

        // Verify link has text
        const linkText = await link.innerText();
        expect(linkText.trim()).not.toBe('');

        // Verify href attribute is present
        const href = await link.getAttribute('href');
        expect(href).not.toBeNull();
        expect(href).not.toBe('');

        console.log(`Link ${i + 1}: ${linkText} - ${href}`);
    }
});

test('loctor test', async({page})=>{

   await page.goto('https://www.amazon.in/');

});