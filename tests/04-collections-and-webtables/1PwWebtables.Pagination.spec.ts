/*
 * Order / Track: PW-13
 * Topic: Paginated Web Tables
 * Purpose: Iterates through DataTables pages via Next button enabled checks, changes page-size dropdown to 50 rows, and searches for a row.
 * Key Concepts: while loop pagination, isEnabled(), selectOption() page size, table search input, Locator.all()
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Check nextButtonLocator.isEnabled() rather than just visibility when paginating until the last page.
 * Run Command: npx playwright test tests/04-collections-and-webtables/1PwWebtables.Pagination.spec.ts
 */
import{test,Locator,expect,Browser} from '@playwright/test'

test('verify pagination webtable elements', async({page})=>{

await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html', {waitUntil:'load'})

let nextButton:boolean=true
while(nextButton){
    let webTable=page.locator('#example')
    await expect(webTable).toBeVisible()
    let webTableRows=await page.locator('#example').locator('tbody tr').all()
        for(let value of webTableRows){
            console.log(await value.innerText())
        }
  let nextButtonLocator = page.locator('button[class="dt-paging-button next"]')
  nextButton = await nextButtonLocator.isEnabled()
  if(nextButton){
await nextButtonLocator.click()
  }
  else
  {
    break
  }
  //button[aria-controls="example"]:nth-child(9)
  //button[aria-controls="example"]:has-text('›')
  
    }


})


test('verify pagination filter webtable elements', async({page})=>{

await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html', {waitUntil:'load'})


    let dropDown = page.locator('select[aria-controls="example"]')
    await dropDown.selectOption('50')

    let webTableRows=await page.locator('#example').locator('tbody tr').all()
    expect(webTableRows.length).toBe(50)
    for(let value of webTableRows){
    console.log(await value.innerText())
    }
})

// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure and skips other tests.
test.only('verify pagination search data from webtable', async({page})=>{

await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html', {waitUntil:'load'})


    let searchBox=page.locator('#dt-search-0')
    await searchBox.fill('Gavin')

    let webTableRows=await page.locator('#example').locator('tbody tr').all()
    if(webTableRows.length>=1){
        for(let value of webTableRows){
           let data=await value.innerText()
           // [CHECK MANUALLY]: Duplicate nested if (data.includes('Gavin Cortez')) check.
           if(data.includes('Gavin Cortez')){
           if(data.includes('Gavin Cortez')){

            console.log('Data is present in the webtable')
        break
        }
            
            else{
                console.log('Data is not present in the webtable')
           }
        }
    }
}


})