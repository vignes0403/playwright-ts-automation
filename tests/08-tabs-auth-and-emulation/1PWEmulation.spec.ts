/*
 * Order / Track: PW-22
 * Topic: Device & Browser Context Emulation
 * Purpose: Creates contexts using Playwright device descriptors (Galaxy S24) and custom overrides for colorScheme, permissions, locale, timezone, viewport, and geolocation.
 * Key Concepts: devices['Galaxy S24'], browser.newContext, colorScheme, permissions, locale, timezoneId, geolocation, ignoreHTTPSErrors, setViewportSize
 * QE Relevance: Good to know
 * Key Takeaway / Gotcha: Context-level options apply at browser context creation; page.setViewportSize() and page.goto() are async and must be awaited.
 * Run Command: npx playwright test tests/08-tabs-auth-and-emulation/1PWEmulation.spec.ts
 */
import {test,devices} from '@playwright/test'

test('test emulator on android',async({browser})=>{

    const Context1=await browser.newContext({...devices['Galaxy S24']})
    const page1=await Context1.newPage()

    await page1.goto('https://www.bing.com/')
    // await page1.waitForTimeout(8000)

    const newContext=await browser.newContext(
        
        //context level browser settings
        {colorScheme:'dark',//std(default), dark mode
        // [CHECK MANUALLY]: 'geoloaction' typo (should be 'geolocation').
        permissions:['notifications','geoloaction','microphone','camera'],
        locale:'en-IN',//Language
        // [CHECK MANUALLY]: 'Asia/Kolkatta' typo (should be 'Asia/Kolkata').
        timezoneId:'Asia/Kolkatta',//timezone
        viewport:{width:2000 , height:1200},//browser resize
        geolocation:{latitude:17.890 ,longitude:78.345},//fake gps lat long
        ignoreHTTPSErrors:true//http certification error, ssl - secured socket
            
        }
        
    )
    const newPage=await newContext.newPage()
    //(page level resize)
    // [CHECK MANUALLY]: Missing await on async newPage.setViewportSize() and newPage.goto() calls.
    newPage.setViewportSize({width:2000 , height:1200})//minimize provide 1 for both
    newPage.goto('https://www.bing.com/')

})

