import{test,expect,Locator,Browser, Frame} from '@playwright/test'
//inlineFrame(iframe)Html element alows to embed one or more html document with itself
// //ex vids,ads etc.,
test('frames', async({browser})=>{
         
        const context=await browser.newContext()
        const page =await context.newPage() 
              
   
        await page.goto('https://ui.vision/demo/webtest/frames/', {waitUntil:'load'})

    const framesLength:Frame[]=page.frames()
    console.log(framesLength.length)

       //no promise returns not recommended
   const frame= page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})

   //or // page.frame({name:'frames'})
    if(frame){
            await frame.locator('input[name="mytext1"]').fill('Value')
            // await frame.fill('input[name="mytext1"]','Value')
            //frame.fill('locator element','value')
            // frame.check('element for radio btn',label)
             }
    else{
        console.log('frame unavailable')
    }
const page1 =await context.newPage() 
    

    await page1.goto('https://ui.vision/demo/webtest/frames/', {waitUntil:'load'})

       // innerFrames or childFrames
        const frame2=page1.frame({url:'https://ui.vision/demo/webtest/frames/frame_3'})
        if(frame2){
        await frame2.fill('input[name="mytext3"]','testing')
        const childFrame=frame2.childFrames()
        console.log('<----------------------------->')
        console.log(childFrame.length)
        console.log('<----------------------------->')
           let radio=  childFrame[0].locator('div#i6')
           await radio.check()//select radio
             expect(radio).toBeChecked
    
    
    const frame3= page1.frame({url:'https://ui.vision/demo/webtest/frames/frame_5'})
    if(frame3){
    
        await frame3.fill('input[name="mytext5"]', 'dummy value')
        let inputField=frame3.locator('input[name="mytext5"]')
        let link= frame3.locator('a[href="https://a9t9.com"]')
       let value =await inputField.inputValue()
        expect(value).toBe('dummy value')
        await link.click()
        await frame3.waitForTimeout(10000)
        expect(frame3.locator('img[class="responsive-img"]')).toBeVisible()


    }
    else{
        console.log('unavailalbe frame3')
    }
    
    
    
    }
    else{
        console.log('frame unavailable')
    }

    await context.close()
    // await browser.close()
})

test('frames approach 2', async({page})=>{

await page.goto('https://ui.vision/demo/webtest/frames/', {waitUntil:'load'})

let totalFrames =page.frames()
console.log(totalFrames.length)

//promise - returns - recommend
const frame3 =page.frameLocator('frame[src="frame_3.html"]')


// let inframe3_1= frame3.frameLocator('iframe[src="https://docs.google.com/forms/d/e/1FAIpQLSf5WiH3jEQApYku0Rl_nreU6_YMuLKAH5ffHuASyykQSIBjmg/viewform?embedded=true"]')
let inframe3_1= frame3.frameLocator('iframe')

await inframe3_1.getByRole('checkbox',{name:'General Web Automation'}).check()
 // frame.check('element for radio btn',label)


})

test('fnested rames site', async({page})=>{

    await page.goto('https://sdetqa.vercel.app/autoplay')

    let totalFrames=page.frames()
console.log(totalFrames.length)

//approach -> using locator instead of framelocator, since iframe is having 2 elements
let outerFrame=page.locator('iframe').first().contentFrame()
let inputElement=outerFrame.frameLocator('iframe').locator('input[id="innerInput"]')
await expect(inputElement).toBeVisible()


})

test.only('frame holds external site', async({page})=>{

    await page.goto('https://sdetqa.vercel.app/autoplay')

    let totalFrames=page.frames()
console.log(totalFrames.length)

//approach -> using locator instead of framelocator, since iframe is having 2 elements
let outerFrame=page.locator('iframe').nth(1)//
await expect(outerFrame).toHaveAttribute("src","https://playwright.dev/")
let innerFrame =outerFrame.contentFrame()




})
