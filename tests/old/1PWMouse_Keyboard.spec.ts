import{test,Locator,expect,Browser} from '@playwright/test'
import { Dialog } from '@playwright/test' 
// await page.screenshot({path:'tests/Download/screenshots/test1.png'})
// test.skip(true, 'url down')
test.beforeEach('verify - whether Url is live',async({page})=>{

    await page.goto('https://sdetqa.vercel.app/autoplay')
  
    await expect(page).toHaveURL(/autoplay/i)
})

test('verify mouse actions',async({page})=>{


const start_stop= page.locator('#toggleBtn')
await start_stop.click()
await start_stop.click()
await expect(start_stop).toContainText(/stop/i)

const rightclkbtn= page.locator('#rightClickBtn')
await rightclkbtn.click({button:'right'})//right, left(default) & middle
await page.screenshot({path:'tests/Download/screenshots/test1.png'})
let all_options =await page.locator('#customContextMenu >button').allInnerTexts()
console.log(all_options)

//full time to handle all dialogs, page.once will handle dialogs once
page.on('dialog',(dialog)=>{
        expect(dialog.message()).toContain('Quit')
        dialog.accept()
})

await page.locator('#customContextMenu >button',{hasText:'Quit'}).click()

    //not recommended
    // const box=await page.locator('#toggleBtn').boundingBox();
    // if(box){
    //     let xx=box.x + (box.width/2)
    //     let yy=box.y + (box.height/2)
    //        await page.mouse.move(xx,yy)
    //         await page.screenshot({path:'tests/Download/screenshots/test1.png'})
    //     await page.mouse.click(xx,yy)
    //         await page.screenshot({path:'tests/Download/screenshots/test1.png'})
    //     await expect(page.locator('#toggleBtn')).toHaveText(/stop/i)
    //     console.log('pass')    
    //     }
   
// mousehover
let tip=page.locator('[title="This is a tooltip"]')
await tip.hover()

console.log(await tip.getAttribute('title'))

await page.waitForTimeout(4000)
await page.screenshot({path:'tests/Download/screenshots/test1.png'})    })

test('verify mouse hover testauto site',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
let hoverinfo= page.locator('.dropbtn')
await hoverinfo.hover()

await page.locator('button[ondblclick="myFunction1()"]').dblclick()
// await page.locator('#field2').screenshot({path:'tests/Download/screenshots/test1.png'})

let drag = page.locator('#draggable')
let drop= page.locator('#droppable')

await drag.hover()
await page.mouse.down()
await drop.hover()
await page.mouse.up()

await drop.screenshot({path:'tests/Download/screenshots/test3.png'})


await page.goto('https://demo.guru99.com/test/drag_drop.html')

//mouse approach for drag & drop
let dragAmount  = page.locator('li[data-id="3"]')
let dropamount= page.locator('#amt7')
await page.screenshot({path:'tests/Download/screenshots/test1.png'})



await dragAmount.hover()
await page.mouse.down()
await dropamount.hover()
await page.mouse.up()
await page.screenshot({path:'tests/Download/screenshots/test1.png'})

let dragSales = page.locator('li[class="block15 ui-draggable"]')
let dropSales = page.locator('#loan')

//inbuild
await dragSales.dragTo(dropSales)
await page.screenshot({path:'tests/Download/screenshots/test2.png'})
})

test('verify mouse test site',async({page})=>{
page.once('dialog',(dialog)=>{
    console.log('pop up')
console.log(dialog.message())
dialog.accept()
})


await page.getByRole('button',{name:'Double click'}).dblclick()
let drag= page.getByText('Drag me')
// let drop= page.getByText('Drop zone')
let drop= page.getByText('Drop zone',{exact:true})//case sensitive for Drop zone text in page
await expect(drag).toBeVisible() 
await expect(drop).toBeVisible() 


page.once('dialog',(dialog)=>{
    expect(dialog.message()).toContain('Dropped!') 
dialog.accept()
})
await drag.dragTo(drop)

})

test.only('verify keyboard slider test site',async({page})=>{
let slider=page.locator('#priceSlider')

await slider.focus()
// await page.keyboard.press('Home')
await page.keyboard.press('End')
await page.screenshot({path:'tests/Download/screenshots/test1.png'})

for(let i=0;i<50;i++){

await page.keyboard.press('ArrowLeft')
}

await page.screenshot({path:'tests/Download/screenshots/test2.png'})
await expect(slider).toHaveValue('50')

let slider1=page.locator('[class="ui-slider-handle ui-corner-all ui-state-default"]').first()
await slider1.focus()
await page.keyboard.press('Home')
for(let i=0;i<100;i++){
    await page.keyboard.press('ArrowRight')
}
await page.screenshot({path:'tests/Download/screenshots/test1.png'})
let slider2=page.locator('[class="ui-slider-handle ui-corner-all ui-state-default"]').last()
await slider2.focus()
await page.keyboard.press('End')
for(let i=0;i<150;i++){
    await page.keyboard.press('ArrowLeft')
}
await page.screenshot({path:'tests/Download/screenshots/test2.png'})

page.keyboard.insertText('send text') //send text is entered in single shot
//over rides existing data present in element
page.keyboard.type('send text')//char is inserted one by one 
//added along with existing data present in element
page.keyboard.up('End')
page.keyboard.down('End')


//dialogue handler

const dialogHandler=async(dialog:Dialog)=>{
                        await dialog.accept()
                        }
page.on('dialog',dialogHandler)
page.off('dialog',dialogHandler)


})