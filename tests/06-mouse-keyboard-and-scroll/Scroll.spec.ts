/*
 * Order / Track: PW-17
 * Topic: Page & Infinite Dropdown Scrolling
 * Purpose: Demonstrates window.scrollBy/scrollTo, scrollIntoViewIfNeeded(), infinite page scrolling until scrollHeight stops growing, and infinite <select> scrolling.
 * Key Concepts: page.evaluate, window.scrollBy/scrollTo/scrollY, scrollIntoViewIfNeeded, document.body.scrollHeight, HTMLSelectElement.scrollTop
 * QE Relevance: Good to know
 * Key Takeaway / Gotcha: Playwright auto-scrolls elements into view before clicks, so explicit scrollIntoViewIfNeeded/evaluate is mainly needed for lazy/infinite loaders.
 * Run Command: npx playwright test tests/06-mouse-keyboard-and-scroll/Scroll.spec.ts
 */
import{test,Locator,expect,Browser} from '@playwright/test'
import { Dialog } from '@playwright/test' 
// await page.screenshot({path:'tests/Download/screenshots/test1.png'})
// test.skip(true, 'url down')
 const url='https://www.worldometers.info/geography/flags-of-the-world/'
test('verify scrolling techniques',async({page})=>{
   
   await page.goto(url)
  //scroll by pixel values(scrolls relative to current position)
   await page.evaluate(()=>window.scrollBy(0,2000))//x,y co ordinates
   //scrollto(scrolls to exact position in page)
   await page.evaluate(()=>window.scrollTo(0,2000))
const scroll=await page.evaluate(()=>window.scrollY)//y axis scroll assert
 expect(scroll).toBe(2000)

})





test('scroll to India flag',async({page})=>{
   
 await page.goto(url)
const inFlag= page.getByAltText('Flag of India')
await inFlag.scrollIntoViewIfNeeded()//useful in static pages
})




test('scroll to footer of page',async({page})=>{
    
 await page.goto(url)
await page.evaluate(()=>window.scrollBy(0,document.body.scrollHeight))// vertical - end of page
await page.evaluate(()=>window.scrollBy(0,document.body.scrollWidth))// horizontal - end of page



})





test('scroll from footer to top',async({page})=>{
    
 await page.goto(url)
await page.keyboard.press('End')
// [CHECK MANUALLY]: Missing await on async page.evaluate(() => window.scrollTo(0, 0)).
page.evaluate(()=>window.scrollTo(0,0)) //top of the page
await page.keyboard.press('End')
await page.evaluate(()=>window.scrollBy(0,-document.body.scrollHeight))//negative - inverse->to top

})


test('infinite scroll',async({page})=>{
await page.goto('https://www.booksbykilo.in/books?pricerange=201to500')

test.slow()

//find a particular book
let targetBook=page.getByAltText(" The Good-Day Bunnies: The Great Spring Cookie Hunt -by-Harriet Margolin ")
let prevHeight=0

while(true){
    let bookFound=await targetBook.count()
    if (bookFound>0){
        await targetBook.scrollIntoViewIfNeeded()
        // [CHECK MANUALLY]: Literal {path:'path'} writes an untracked 'path' file at repository root.
        await targetBook.screenshot({path:'path'})
        break
    }
await page.waitForTimeout(1000)
// [CHECK MANUALLY]: Missing await on async page.evaluate(() => window.scrollTo(...)).
page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))//will scroll down
await page.waitForTimeout(2000)
let currentHeight=await page.evaluate(()=>document.body.scrollHeight)

console.log(currentHeight,prevHeight)
if(currentHeight===prevHeight){
  let totalBookLocators =page.locator('[id="divItemCard"]')//number of book title locators in array
   // [CHECK MANUALLY]: Missing () and await on totalBookLocators.count (logs method reference instead of count).
   console.log(totalBookLocators.count)

  break
}
prevHeight=currentHeight

}


})

test('infinite scroll in dropdown',async({page})=>{

    await page.goto('https://sdetqa.vercel.app/autoplay')
    let dropdown=page.locator('#scrollable')
   await expect(dropdown).toBeVisible()
// await dropdown.selectOption({label:'Item 180'})

await dropdown.evaluate(async(select:HTMLSelectElement)=>{
// infinite scroll in select from dropdown
while(true){
const itemFound=Array.from(select.options).some(options => options.text === 'Item 200')

    if (itemFound){
        break
    }

    select.scrollTop=select.scrollHeight//scroll down and move to top, new items to load
// wait for new items
await new Promise((resolve)=> setTimeout(resolve,100))
}

})

await dropdown.selectOption({label:'Item 200'}) 





})