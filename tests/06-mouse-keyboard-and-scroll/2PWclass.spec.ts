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

await page.screenshot({path:'tests/Additional/Download/screenshots/input2.png'})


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


await page.screenshot({path:'tests/Additional/Download/screenshots/input3.png'})
}
)











