import {test,devices} from '@playwright/test'

test('test emulator on android',async({browser})=>{

    const Context1=await browser.newContext({...devices['Galaxy S24']})
    const page1=await Context1.newPage()

    await page1.goto('https://www.bing.com/')
    // await page1.waitForTimeout(8000)

    const newContext=await browser.newContext(
        
        //context level browser settings
        {colorScheme:'dark',//std(default), dark mode
        permissions:['notifications','geoloaction','microphone','camera'],
        locale:'en-IN',//Language
        timezoneId:'Asia/Kolkatta',//timezone
        viewport:{width:2000 , height:1200},//browser resize
        geolocation:{latitude:17.890 ,longitude:78.345},//fake gps lat long
        ignoreHTTPSErrors:true//http certification error, ssl - secured socket
            
        }
        
    )
    const newPage=await newContext.newPage()
    //(page level resize)
    newPage.setViewportSize({width:2000 , height:1200})//minimize provide 1 for both
    newPage.goto('https://www.bing.com/')

})

