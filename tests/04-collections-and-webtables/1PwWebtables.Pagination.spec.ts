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

test.only('verify pagination search data from webtable', async({page})=>{

await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html', {waitUntil:'load'})


    let searchBox=page.locator('#dt-search-0')
    await searchBox.fill('Gavin')

    let webTableRows=await page.locator('#example').locator('tbody tr').all()
    if(webTableRows.length>=1){
        for(let value of webTableRows){
           let data=await value.innerText()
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