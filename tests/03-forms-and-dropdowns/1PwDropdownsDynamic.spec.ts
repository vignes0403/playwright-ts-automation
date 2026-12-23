/*
 * Order / Track: PW-10
 * Topic: Dynamic & Custom Dropdowns
 * Purpose: Automates live search auto-suggestions on Amazon India and a custom non-native role="listbox" dropdown in OrangeHRM.
 * Key Concepts: waitFor({state: 'visible'}), toHaveCount, nth(), regex matching, custom div[role="listbox"] dropdowns
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Custom UI dropdowns without <select> cannot use .selectOption(); open the trigger and click the matching listbox option instead.
 * Run Command: npx playwright test tests/03-forms-and-dropdowns/1PwDropdownsDynamic.spec.ts
 */
import{test,expect,Browser,Locator} from '@playwright/test'

test('verify dropdowns dynamic', async({page})=>{
await page.goto('https://www.amazon.in/',{waitUntil:'load'})


await page.locator('#twotabsearchtextbox').fill('whey')

// await page.waitForTimeout(8000)

let options:Locator= page.locator('.left-pane-results-container>div')

await options.first().waitFor({state:'visible'})
let count = await options.count()
await expect(options,'listed suggestions').toHaveCount(10)
console.log(await options.nth(2).innerText())


for(let i =0;i<count;i++){
    console.log(await options.nth(i).innerText())
}
for(let i =0;i<count;i++){
   const suggestion = await options.nth(i).innerText()
if(/isolate/i.test(suggestion))
    {
        await options.nth(i).click();
        break
    }
}

// alternative
// [CHECK MANUALLY]: para.trim is missing () (stores function references) and console.log(ii) prints the whole array each iteration.
let ii=(await options.allTextContents()).map(para=>para.trim)
for(let value of ii)
{
    console.log(ii)
}
// .left-pane-results-container>div
//page.getByTitle





})

// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure and external sites (amazon.in / orangehrm) may flake in CI.
test.only('verify orhm hidden select dropdown', async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{waitUntil:'load'})

await page.getByPlaceholder(/username/i).fill('Admin')
await page.getByPlaceholder(/password/i).fill('admin123')
await page.locator('button[type="submit"]').click()
// await page.getByRole('button',{name:/login/i}).click()
// await page.locator('a[class="oxd-main-menu-item active"]').click()

await page.getByText(/pim/i).click()

await page.locator('form i').nth(2).click()

await page.waitForTimeout(4000)

let options = page.locator('div[role="listbox"] span')

let listCount=await options.count()
console.log(listCount)
for(let i=0;i<listCount;i++){

    let txt= await options.nth(i).innerText()
    if(txt=='Automation Tester')
    {
        await options.nth(i).click()
        break
    }
console.log(txt)
}

let txtt = await options.allTextContents()//return array of strings


})