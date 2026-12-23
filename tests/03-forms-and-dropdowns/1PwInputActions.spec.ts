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
