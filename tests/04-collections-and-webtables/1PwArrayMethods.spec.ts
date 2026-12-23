/*
 * Order / Track: PW-11
 * Topic: Locator Collections & Array Methods
 * Purpose: Reads multiple product titles via .allTextContents() and .all(), iterating with .map(), regex tests, for..of, and for..in.
 * Key Concepts: Locator.first/last/nth, allTextContents, all(), Locator[], Array.map, includes, regex .test()
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: innerText() respects CSS visibility while textContent() includes hidden DOM text; .all() returns an array of Locator objects.
 * Run Command: npx playwright test tests/04-collections-and-webtables/1PwArrayMethods.spec.ts
 */
import{test,Locator,expect,Browser} from '@playwright/test'

test('verify webtable elements', async({page})=>{

await page.goto('https://demowebshop.tricentis.com/', {waitUntil:'load'})

await expect(page.getByAltText("Tricentis Demo Web Shop")).toBeVisible()

const products=page.locator('.product-title')
//innertext obeys css rules or commands (visible) 
//textcontent(extracts all details from css for element including hidden)
await products.first().innerText()
await products.last().innerText()
console.log(await products.nth(3).innerText())
// [CHECK MANUALLY]: Missing () and await on products.count (stores function reference instead of number).
let prodCount=products.count
let productContents=await products.allTextContents()

for(let value of productContents){
if(value.includes('computer')){
console.log('if exact match',value)
    }
else if((/virtual/i).test(value))
    {
console.log('else test regex',value)
    }
    else{
        console.log('remaining',value)
    }
}
//if any one matches some()

//find() - finding the first item that matches and returns(no match ->undefined)
//filter() - find all items that matches & returns []
//map -> returns new []
//foreach() -> returns new []

//some -> boolean, includes -> boolean

productContents.map((items)=>{
 let trimmed=items.trim()
    if((/computer/i).test(trimmed)){
console.log(trimmed)
    }
    else if(('$25 Virtual Gift Card').includes(trimmed))
    {
      console.log(trimmed)  
    }
})

//all() -> the array of Locators
let productLocators:Locator[]=await products.all()
for(let value of productLocators){
    console.log(await value.innerText())
}

const prodLocators= await products.all()
for(let i in prodLocators){
    console.log(await prodLocators[i].innerText())
}







})