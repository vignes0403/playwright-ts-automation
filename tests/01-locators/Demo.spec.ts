/*
 * Order / Track: PW-03
 * Topic: Locator & XPath Playground
 * Purpose: Early exploration script combining getBy* locators, CSS combinators, XPath expressions, .all(), and .count() on UltimateQA.
 * Key Concepts: XPath locators, Locator.all(), Locator.count(), commented CSS combinators & .or() notes
 * QE Relevance: Good to know
 * Key Takeaway / Gotcha: Prefer Playwright chained locators (.and/.or) over complex XPath; calling .all() snapshots matched elements at that moment.
 * Run Command: npx playwright test tests/01-locators/Demo.spec.ts
 */
import{test, expect, Locator, Browser} from '@playwright/test';

test('Demo', async ({ page }) => {
  
//await page.goto('https://courses.ultimateqa.com/users/sign_in', { waitUntil: 'domcontentloaded' });
/*
await page.goto('https://courses.ultimateqa.com/users/sign_in', { waitUntil: 'commit' });

await page.getByPlaceholder('Email').fill('test@example.com')
await page.getByPlaceholder('Password').fill('password123')
await page.getByRole('checkbox', { name: 'Remember me' }).check()
await page.getByRole('button', { name: 'Sign in' }).click()
*/
// await page.goto('https://ultimateqa.com/complicated-page', { waitUntil: 'domcontentloaded' });
// // page.goto('https://ultimateqa.com/complicated-page', { waitUntil: 'commit' });

// await page.getByRole('heading', { name: 'Skills Improved:' }).click()

// //getByText() is a method that allows you to locate an element on the page based
// //getByAltText() is a method that allows you to locate an element on the page based on its alt text
// //getByTitle()
// //getByLabel()
// //getByPlaceholder()
// //getByRole()
// //getByTestId()

// const footerText = page.getByText(/nextLevel solutions usa/i);

// // And of course, we never forget our 'await' for the assertion!
// await expect(footerText).toBeVisible();

// // If you needed to scroll to it so the boss can see it in a video recording:
// await footerText.scrollIntoViewIfNeeded();

// await expect(footerText).toContainText(/NextLevel/i);
//     await expect(footerText).toHaveText(/llc$/i);
// //await expect(footerText).toHaveText(/Solutions USA$/);

// // await page.locator('input#user_login_6a81e65d140b2').fill('vignesh')
// // await page.locator('input#user_pass_6a81e65d140b2').fill('pass')

// // await page.locator('input#user_login_6a81e65d140b2').first().fill('vignesh')
// // await page.locator('input#user_pass_6a81e65d140b2').nth(2).fill('pass')

// await page.getByPlaceholder('Username').first().fill('vignesh')
// await page.getByPlaceholder('Password').first().fill('password123')

// // Clicks the first "hide" link it finds (the one on the left)
// await page.locator('.lwptoc_toggle_label').filter({ hasText: /^hide$/i }).first().click();

// // Clicks the second "hide" link (the one on the right)
// await page.locator('.lwptoc_toggle_label').filter({ hasText: /^hide$/i }).nth(1).click();


// CSS
// await page.goto('https://ultimateqa.com/filling-out-forms/', { waitUntil: 'domcontentloaded' });// { waitUntil: 'commit' });
// await page.getByPlaceholder('Name').first().fill('Vignesh')
// await page.getByPlaceholder('Name').nth(1).fill('Vignesh')

// // await page.locator('input.et_pb_contact_name_0').fill('Vignesh')
// // await page.locator('input.et_pb_contact_name_1').fill('Vignesh')
// await page.locator('textarea[name="et_pb_contact_message_1"]').fill('test')

// await page.goto('https://ultimateqa.com/fake-landing-page', { waitUntil: 'domcontentloaded' });
// await expect(page.locator('img[class*="wp-image-4823"]')).toBeVisible();

// await page.goto('https://ultimateqa.com/automation/fake-pricing-page/', { waitUntil: 'domcontentloaded' });


// //picks from 4 elements present in the tag, 
// let i:Locator = page.locator('ul#menu-footer-main-menu li:nth-child(3)')
// let text = await i.textContent()
// console.log(text)
// let innertext = await i.innerText()
// console.log(innertext)

// ?? (Nullish Coalescing)
// let rawText = await i.textContent();
// let text = rawText ?? ''; // "If it's null, just make it an empty string"

// expect(i).toContainText(/academy/i)
// expect(i).toHaveText('Java SDET Academy')

// //why innertext & textcontent are not working in playwright?

// //direct child - tagging the child tag with the parent tag using '>' symbol
// let j =page.locator('ul#menu-footer-main-menu >li').textContent()
// console.log(j)
// await page.goto('https://ultimateqa.com/automation/fake-pricing-page/', { waitUntil: 'domcontentloaded' });

// //descendant - space let the element to be anywhere in the hierarchy
// let k = page.locator('ul#menu-footer-main-menu a[href="https://ultimateqa.com/blog/"]').innerText()
// console.log(k)

// // + input (sibling tag) - selects the next sibling of the element
// //   await page.locator("label[for='pwd'] + input").fill('SuperSecretPassword123');

//   //and or has methods in playwright

// // Playwright's native OR logic
// //(and logic =>.and())
// // const successMsg = page.locator('.alert-success');
// // const errorMsg = page.locator('.alert-danger');

// // // The test passes if EITHER the success OR the error message pops up
// // await expect(successMsg.or(errorMsg)).toBeVisible();

await page.goto('https://ultimateqa.com/fake-landing-page',{waitUntil:'domcontentloaded'})//, {waitUntil: 'commit'})

// [CHECK MANUALLY]: Invalid XPath syntax (and/or outside predicates) and unawaited unused locator expressions.
page.locator('//a[contains(@class,"et_pb_button")] and [text()="View Courses"]')
page.locator('//a[contains(@class,"et_pb_button")] or [text()="View Courses"]')

let viewCoursesButton:Locator = page.locator('//a[contains(@class,"et_pb_button")][text()="View Courses"]')
let count = await viewCoursesButton.count()
expect(count).toBeGreaterThan(0)

let sixElements:Locator = page.locator('//a[contains(@class,"et_pb_button")]')

//locator to Array
let sixArray = await sixElements.all()
console.log(sixArray)
// [CHECK MANUALLY]: Clicking all 6 buttons sequentially on one page may fail if the first click navigates away.
for(let value of sixArray){
  await value.click()
}
let locatorCount = await sixElements.count()
console.log(locatorCount)


// Start/stop button
//  //buttom[text()='Start' or text()='Stop']

// sixElements.getByRole('button',{name:/start|stop/i})
//or
//sixElements.locator('button',{hasText:/start|stop/i})


})