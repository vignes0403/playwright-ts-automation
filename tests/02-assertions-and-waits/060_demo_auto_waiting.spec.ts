/*
 * Order / Track: PW-06
 * Topic: Auto-Waiting, Timeouts & Force Actions
 * Purpose: Demonstrates Playwright auto-waiting, tripling test timeout via test.slow(), per-assertion timeout overrides, and click({force: true}).
 * Key Concepts: test.slow(), assertion timeout option, auto-waiting, actionability checks, force: true
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Only use {force: true} as a last resort because bypassing actionability checks can mask real UI overlap/disabled bugs.
 * Run Command: npx playwright test tests/02-assertions-and-waits/060_demo_auto_waiting.spec.ts
 */
import { test, expect } from '@playwright/test';

test("auto waiting", async({page})=>{

  // test.setTimeout(20000)

  // Triples default 30s test timeout to 90s for slow test environments
  test.slow()  // 90 secs

    await page.goto('https://demowebshop.tricentis.com/');

  //Assertions :

  // Auto wait works 
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/",{timeout:10000})
  await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout:10000})

  //Actions
   await page.locator('#small-searchterms').fill("Laptop"); 

    // Disables non-essential actionability checks
  // will not check that the target element actually receives click events.
    await page.locator('.button-1.search-box-button').click({force:true})

})