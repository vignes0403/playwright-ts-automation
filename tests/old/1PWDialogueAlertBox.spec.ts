import {expect, Browser,Locator,test} from '@playwright/test'
// alert(), confirm(), prompt()
test('Handle Alerts', async({page})=>{
// page.on('dialog',dialog=>dialog.accept())

await page.goto('https://testautomationpractice.blogspot.com/', {waitUntil:'load'})

// PW default alert handling -> dialog.dismiss

page.on('dialog',async (dialog)=>{
    console.log('testing',dialog.type())
    console.log('testing msg',dialog.message())
    console.log('testing msg',dialog.defaultValue())
     expect(dialog.type()).toBe('prompt')
    await dialog.accept('john')
    // await dialog.dismiss()
})

// let simpleAlert= page.locator('button[id="alertBtn"]')
// let confirmAlert= page.locator('button[id="confirmBtn"]')
// await expect(simpleAlert).toBeVisible()
// await expect(confirmAlert).toBeVisible()
// await simpleAlert.click()
// await confirmAlert.click()

let promptAlert= page.locator('button[id="promptBtn"]')
await expect(promptAlert).toBeVisible()
await promptAlert.click()



// let confirmAlertValidation= page.locator('p[id="demo"]')
// await expect(confirmAlertValidation).toHaveText('You pressed OK!')
// await expect(confirmAlertValidation).toHaveText('You pressed Cancel!')

let promptAlertValidation= page.locator('p[id="demo"]')
await expect(promptAlertValidation).toHaveText('Hello john! How are you today?')




})