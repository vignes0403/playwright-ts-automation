/*
 * Order / Track: PW-05
 * Topic: Hard vs Soft Assertions
 * Purpose: Contrasts standard hard assertions (stop test on first failure) with expect.soft() (record failure and continue remaining checks).
 * Key Concepts: expect(), expect.soft(), waitForTimeout
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Use expect.soft() when checking multiple independent fields so one mismatch does not hide later failures.
 * Run Command: npx playwright test tests/02-assertions-and-waits/059_soft_vs_hard_Assertion.spec.ts
 */
import { test, expect } from '@playwright/test';

test('Hard Assertions Example', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    //1
    // [CHECK MANUALLY]: Intentionally wrong title ('Demo Web Shop2') causes guaranteed failure in CI.
    await expect(page).toHaveTitle('Demo Web Shop2');

    //2
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/');

    //3
    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();

    await page.waitForTimeout(5000);
});

test('Soft Assertions Example', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');

    //1
    // [CHECK MANUALLY]: Intentionally wrong title ('Demo Web Shop2') marks soft assertion failed in CI.
    await expect.soft(page).toHaveTitle('Demo Web Shop2'); //Marked as failed . other assertions wil continue

    //2
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com/');

    //3
    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(logo).toBeVisible();

    await page.waitForTimeout(5000);
});