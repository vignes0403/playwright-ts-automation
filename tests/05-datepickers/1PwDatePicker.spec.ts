/*
 * Order / Track: PW-14
 * Topic: Date Pickers & Calendar Widgets
 * Purpose: Automates jQuery prev/next calendar navigation with a typed helper function, month/year dropdown calendars, and Booking.com date selection.
 * Key Concepts: typed Page helper with default param (future: boolean = true), while loop calendar traversal, selectOption, getByTestId
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Extract calendar prev/next traversal into a parameterized helper to avoid duplicating date-selection loops across tests.
 * Run Command: npx playwright test tests/05-datepickers/1PwDatePicker.spec.ts
 */
import{test,Locator,expect,Browser,Page} from '@playwright/test'

const SelectDates= async (page:Page,year:string,month:string,date:string,future:boolean=true)=>{
 while(true)
    {
        let currentYear  = page.locator('span[class="ui-datepicker-year"]')
        let currentYearText=await currentYear.textContent()
        let currentMonth = page.locator('span[class="ui-datepicker-month"]')
        let currentMonthText=await currentMonth.textContent()

        if(currentMonthText===month && currentYearText===year)
        {
        console.log('current month and year matches with expected',currentMonthText,currentYearText)
        break
        }
        if(future)
        {
        await page.locator('.ui-datepicker-next').click()
        }
        else{
        await page.locator('.ui-datepicker-prev').click()
        }
       
    }


    let dateArray  = await page.locator('table[class="ui-datepicker-calendar"] td').all()
    for(let value of dateArray)
    {
        let dateText=await value.innerText()
        if(dateText==date)
        {
            await value.click()
            console.log('clicked on date',dateText)
            break
        }
    }
}

test('verify Date Picker elements', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/', {waitUntil:'load'})

const datepicker=page.locator('input[id="datepicker"]')
await datepicker.click()

await SelectDates(page,'2023','December','25',false)
   let expectedDate='12/25/2023'//dd/mm/yyyy format
   let actualDate=await datepicker.inputValue()
   expect(actualDate).toBe(expectedDate)
   console.log('actual date & expected date',actualDate,expectedDate)

})

test('verify Date Picker elements dropdowns', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/', {waitUntil:'load'})

const datepicker=page.locator('input[id="txtDate"]')
await datepicker.click()

// [CHECK MANUALLY]: Missing await on both .selectOption() calls.
page.locator('select[class="ui-datepicker-month"]').selectOption('Dec')
page.locator('select[class="ui-datepicker-year"]').selectOption('2027')

let date='25'
let dateArray  = await page.locator('table[class="ui-datepicker-calendar"] td').all()
    for(let value of dateArray)
    {
        let dateText=await value.innerText()
        if(dateText==date)
        {
            await value.click()
            console.log('clicked on date',dateText)
            break
        }
    }
   let actualDate=await datepicker.inputValue()
    expect(actualDate).toBe('25/12/2027')

})

// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure; booking.com URL also includes an expired/bot-challenged query param.
test.only('verify Date Picker elements bootstrap dropdown', async({page})=>{

await page.goto('https://www.booking.com/?chal_t=1788779169141&force_referer=', {waitUntil:'load'})


// Click that bad boy to open the date picker
let dateInput=page.getByTestId('searchbox-dates-container')
await expect(dateInput).toBeVisible();
await dateInput.click();

//oct 1 2026 to nov 1 2026
let checkinDate='1'
let checkinMonth='October'
let checkinYear='2026'
let checkoutDate='1'
let checkoutMonth='November'
let checkoutYear='2026'

while(true){


// [CHECK MANUALLY]: .nth(0) is inside the CSS selector string instead of chained as .locator(...).nth(0).
let monthLocator=page.locator('h3[class="e7addce19e af236b7586"].nth(0)')
let actualMonthCheckin=await monthLocator.innerText()
// [CHECK MANUALLY]: Overwriting actualMonthCheckin before .split(' ')[1] makes actualYearCheckin undefined.
actualMonthCheckin=actualMonthCheckin.split(' ')[0]
let actualYearCheckin=actualMonthCheckin.split(' ')[1]



if(actualMonthCheckin===checkinMonth){
console.log('actualMonthCheckin',actualMonthCheckin)
    break
}

await page.locator('button[aria-label="Next month"]').click();


}

//table[class="b8fcb0c66a"] tbody tr

let allDatesCheckin=await page.locator('table[class="b8fcb0c66a"]').nth(0).locator('td').all()
for(let value of allDatesCheckin){
let dateText=await value.innerText()
if(dateText===checkinDate){
    await value.click()
    console.log('clicked on checkin date',dateText)
break
}
}
// checkout
while(true){
// [CHECK MANUALLY]: .nth(1) is inside the CSS selector string instead of chained as .locator(...).nth(1).
let monthLocator2=page.locator('h3[class="e7addce19e af236b7586"].nth(1)')
let actualMonthCheckout=await monthLocator2.innerText()
// [CHECK MANUALLY]: Overwriting actualMonthCheckout before .split(' ')[1] makes actualYearCheckout undefined.
actualMonthCheckout=actualMonthCheckout.split(' ')[0]
let actualYearCheckout=actualMonthCheckout.split(' ')[1]

if(actualMonthCheckout===checkoutMonth){

console.log('actualMonthCheckout',actualMonthCheckout)
break
}
await page.locator('button[aria-label="Next month"]').click();
}

let allDatesCheckout=await page.locator('table[class="b8fcb0c66a"]').nth(1).locator('td').all()
for(let value of allDatesCheckout){
let dateText=await value.innerText()
if(dateText===checkoutDate){
    await value.click()
    console.log('clicked on checkout date',dateText)
break
}
}





})