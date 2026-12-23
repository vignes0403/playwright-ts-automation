/*
 * Order / Track: PW-07
 * Topic: Text Input Actions & Attributes
 * Purpose: Tests text input visibility/state checks, reading attributes with nullish coalescing (??), filling text, and verifying inputValue().
 * Key Concepts: toBeVisible, toBeEnabled, getAttribute, nullish coalescing (??), toHaveAttribute, fill, inputValue, getByPlaceholder
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Use .fill() instead of deprecated .type(), and use .inputValue() (not .textContent()) to read typed values from <input> elements.
 * Run Command: npx playwright test tests/03-forms-and-dropdowns/1PwInputActions.spec.ts
 */
import {test, expect, Locator, Browser} from '@playwright/test'

test('verify actions', async ({page})=>{

//     await page.route('**/*', (route) => {
//     const requestType = route.request().resourceType();
//     if (requestType === 'image' || requestType === 'media' || requestType === 'font') {
//         route.abort(); // Kill it
//     } else {
//         route.continue(); // Let everything else load
//     }
// });


await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil:'commit'});// 'commit, domcontentloaded'

// await expect(page.getByText(/Automation Testing Practice/i)).toBeVisible()

// (1) Text Input Box
// await mandatory for all element related expect verification
//enable or visible
let NameInput = page.locator('#name')
await expect(NameInput).toBeVisible()
await expect(NameInput).toBeEnabled()
// [CHECK MANUALLY]: Contradicts toBeEnabled() above on the same #name input; guaranteed failure.
await expect(NameInput).toBeDisabled()

//Attribute fetch
/*---------------------------------------------------------------------------------------------------------*/
// If it returns null, it falls back to an empty string ''
const lengthInput:string =await NameInput.getAttribute('maxlength')?? '';//null coalescing operator
// const lengthInput =await NameInput.getAttribute('maxlength')!;

//verification of attribute value
/*---------------------------------------------------------------------------------------------------------*/
await expect(NameInput).toHaveAttribute('maxlength','15')

// const lengthInput =await NameInput.getAttribute('maxlength')!;
// expect(lengthInput).toBe('15')


//pass values in input elements, type method no longer updateSetAccessorDeclaration, instead use fill method
/*---------------------------------------------------------------------------------------------------------*/
await NameInput.fill('Test User') 
// to capture value passed in input field, use inputValue method
let passedIP=await NameInput.inputValue()
console.log(passedIP)
expect(passedIP).toBe('Test User')

//await page.waitForTimeout(3000)


await page.getByPlaceholder('Enter name').fill('Test User') //PW def locators (placeholder attribute)
//await page.locator('#name').fill('Test User') //css

})
