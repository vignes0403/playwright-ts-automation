/*
 * Order / Track: PW-08
 * Topic: Radio Buttons & Checkboxes
 * Purpose: Demonstrates checking radio buttons, bulk check/uncheck of weekday checkboxes with loops & .map(), slicing, and state toggling.
 * Key Concepts: check, uncheck, isChecked, toBeChecked, not.toBeChecked, Array.map, slice, Map
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Prefer .check() over .click() for radios/checkboxes because .check() is idempotent and waits for checked state.
 * Run Command: npx playwright test tests/03-forms-and-dropdowns/1pwRadio.spec.ts
 */
import {test, expect, Locator, Browser} from '@playwright/test'
// (2) check Box & radio button, check & toBeChecked 
//test.only - run this test alone during execution
// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure and skips all other tests.
test.only('verify radio & check buttons', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil:'commit'});// 'commit, domcontentloaded'

let checkBoxMale=page.locator('#male')
let checkBoxFemale=page.locator('#female')
expect(await checkBoxMale.isChecked()).toBe(false)
expect(await checkBoxFemale.isChecked()).toBe(false)

await checkBoxMale.check()
await expect(checkBoxMale).toBeChecked() 
expect(await checkBoxMale.isChecked()).toBe(true)


// let sundaycheck = page.getByLabel('sunday')
// await sundaycheck.check()
// expect(await sundaycheck.isChecked()).toBe(true)
// check & uncheck
// let sunBox = page.locator('#sunday')
// await expect(sunBox).toBeEnabled()
// await expect(sunBox).toBeVisible()

// await sunBox.check()
// await expect(sunBox).toBeChecked()
// await sunBox.uncheck()

// let monBox = page.locator('#monday')
// await monBox.check()
// await expect(monBox).toBeChecked()

// check all days checkbox
// <--------------------------------------------------------------------------------------------------------------->
let days =['#sunday','#monday', '#tuesday','#wednesday','#thursday','#friday', '#saturday']

for (let value of days){
let checkdays= page.locator(value)
await expect(checkdays).toBeEnabled()
await expect(checkdays).toBeVisible()

await checkdays.check()
// [CHECK MANUALLY]: Missing await on async Playwright assertion expect(checkdays).toBeChecked().
expect(checkdays).toBeChecked()
}

//map method // uncheck all days

let uncheck =days.map(day=>page.locator(day))
expect(uncheck.length).toBe(7)

for(let day of uncheck){
    await day.uncheck()
    await expect(day).not.toBeChecked() //negation checking unchecked or not
}


//check last 2
for (let val of uncheck.slice(-2)){
await val.check()
await expect(val).toBeChecked()
await page.waitForTimeout(2000)
}


let checkmap = new Map<number,string>()


// await page.waitForTimeout(9900)

//if unchecked -> check & if checked -> uncheck checkboxes

for(let day of uncheck){
if(await day.isChecked())
   { //when checkbox(es) are selected
    await day.uncheck()
    await expect(day).not.toBeChecked() //negation checking unchecked or not
   }
   else
   {
    // when checkbox(es) are unselected
    await day.check()
    await expect(day).toBeChecked()
   }

}

//random selection of checkboxes
let i=[1,3,6]
for(let v of i)
{
    await uncheck[v].check()
    await expect(uncheck[v]).toBeChecked()
}


})