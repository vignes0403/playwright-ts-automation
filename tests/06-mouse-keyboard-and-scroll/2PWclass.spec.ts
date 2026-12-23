/*
 * Order / Track: PW-16
 * Topic: Scroll Height, Custom Combo Box & Keyboard Clipboard
 * Purpose: Checks document scrollHeight stability, selects an item in a custom #comboBox dropdown, and practices Ctrl+A/C/V, Tab, and Shift+Tab keyboard shortcuts.
 * Key Concepts: keyboard.press/down/up/insertText, Tab/Shift+Tab navigation, document.body.scrollHeight, custom #comboBox dropdown
 * QE Relevance: Good to know
 * Key Takeaway / Gotcha: Filename says 2PWclass but contains no TypeScript classes; keyboard shortcuts like Control+A can be passed as a chord or separate down/press/up calls.
 * Run Command: npx playwright test tests/06-mouse-keyboard-and-scroll/2PWclass.spec.ts
 */
// [CHECK MANUALLY]: Misnamed file (2PWclass contains no TypeScript classes; tests scroll, custom combo dropdown, and keyboard clipboard).
import{test,expect,Locator} from '@playwright/test'

test.beforeEach('verify Url',async({page})=>{
// await page.goto('https://sdetqa.vercel.app/autoplay')
await page.goto('https://testautomationpractice.blogspot.com/')
})


test('verify mouse actions for sdetqa url',async({page})=>{
test.slow()
// while(true){
//     page.keyboard.press('End')
//     page.keyboard.insertText('Fill the blank')//no key down or up
//     page.keyboard.down('Shift')//press shift key
//     page.keyboard.type('End')//type end in keyboard
//     page.keyboard.up('Shift')//release shift key
// break
// }

let prevH=0
while(true){
    await page.keyboard.press('End')
    await page.waitForTimeout(2000)
    const curH= await page.evaluate(()=>document.body.scrollHeight)
    console.log(prevH)
    console.log(curH)

if(curH===prevH){
console.log('scroll ended')
    break
}
prevH=curH
}
})



test('verify mouse actions for testauto blog url',async({page})=>{
await page.locator('#comboBox').click()
await page.locator('#dropdown div:nth-child(100)').click()


//scroll on table
// page.locator('[id="DataTables_Table_0"] tbody tr:nth-child(8) td:nth-child(5)')
//tbody -> tr:nth-child(8) -> td:nth-child(1)

})

// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure; beforeEach navigates to testautomationpractice.blogspot.com despite 'sdetqa url' title.
test.only('verify keyboard actions for sdetqa url',async({page})=>{



const ip=page.locator('input#input1')
// ip.focus() or ip.click()
await ip.focus()
await page.keyboard.insertText('Viro')

await page.keyboard.down('Control')
await page.keyboard.press('A')
await page.keyboard.press('C')
await page.keyboard.up('Control')

await page.keyboard.press('Tab')
await page.keyboard.press('Tab')


await page.keyboard.down('Control')
await page.keyboard.press('V')
await page.keyboard.up('Control')

await page.keyboard.press('Tab')
await page.keyboard.press('Tab')


await page.keyboard.down('Control')
await page.keyboard.press('V')
await page.keyboard.up('Control')

// [CHANGED]: 'tests/Additional/Download/screenshots/input2.png' -> 'test-results/screenshots/input2.png' (redirect runtime screenshot to ignored test-results/)
await page.screenshot({path:'test-results/screenshots/input2.png'})


await page.keyboard.press('Control+A')
await page.keyboard.press('Backspace')


await page.keyboard.down('Shift')
await page.keyboard.press('Tab')
await page.keyboard.press('Tab')
await page.keyboard.up('Shift')

await page.keyboard.press('Backspace')

await page.keyboard.down('Shift')
await page.keyboard.press('Tab')
await page.keyboard.press('Tab')
await page.keyboard.up('Shift')

await page.keyboard.press('Backspace')


// [CHANGED]: 'tests/Additional/Download/screenshots/input3.png' -> 'test-results/screenshots/input3.png' (redirect runtime screenshot to ignored test-results/)
await page.screenshot({path:'test-results/screenshots/input3.png'})
}
)











