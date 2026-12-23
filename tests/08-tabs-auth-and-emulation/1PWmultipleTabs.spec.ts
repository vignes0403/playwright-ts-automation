/*
 * Order / Track: PW-21
 * Topic: Multiple Tabs, Popup Windows & HTTP Basic Auth
 * Purpose: Injects HTTP Basic Auth via browser.newContext({httpCredentials}) and captures newly opened tabs/windows using Promise.all([waitForEvent('page'), click]).
 * Key Concepts: browser.newContext, httpCredentials, context.waitForEvent('page'), Promise.all, context.pages()
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Start waitForEvent('page') inside Promise.all BEFORE clicking the trigger link/button to avoid missing fast popup openings.
 * Run Command: npx playwright test tests/08-tabs-auth-and-emulation/1PWmultipleTabs.spec.ts
 */
//auth

// https://the-internet.herokuapp.com/basic_auth

import{test,expect,Locator,Browser} from '@playwright/test'

test('verify auth pop up', async({browser})=>{

const newContext= await browser.newContext({

    httpCredentials:{//alternative to .env file(hidden)
        username:"admin",
        password:"admin"
    }


})
const newPage=await newContext.newPage()


//await newPage.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth')

await newPage.goto('https://the-internet.herokuapp.com/basic_auth')

await expect(newPage.locator('text=Congratulations')).toBeVisible();



})

//browser context can have multiple pages
//Page -> single tab / popup window (within browser context)


test('verify multiple tabs', async({browser})=>{

const newContext= await browser.newContext()
const newPage=await newContext.newPage()

await newPage.goto('https://sdetqa.vercel.app/autoplay.html')

// Wait for the new tab event concurrently with the click so no popup event is missed
const [newTab] = await Promise.all([

    newContext.waitForEvent('page'),
    newPage.locator('button',{ hasText:'New Tab'}).click()

])
// newPage.getByRole('button',{ name:'new tab'})

console.log(await newTab.title())
await expect(newTab).toHaveTitle(/playwright/i)
await expect(newTab).toHaveURL(/playwright/i)

// newPage.close()
// newContext.close()
})

//new Window
// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure and skips other tests.
test.only('verify multiple tab in new window', async({browser})=>{

const newContext= await browser.newContext()
const newPage=await newContext.newPage()

await newPage.goto('https://sdetqa.vercel.app/autoplay.html')

const [newWin] = await Promise.all([

    newContext.waitForEvent('page'),
    newPage.locator('button',{ hasText:'New Window'}).click()

])
// newPage.getByRole('button',{ name:'new tab'})

console.log(await newWin.title())
await expect(newWin).toHaveTitle(/playwright/i)
await expect(newWin).toHaveURL(/playwright/i)
await expect(newWin.locator('a[class="getStarted_Sjon"]')).toBeVisible()

// [CHECK MANUALLY]: Asserts third-party playwright.dev homepage brand logos ('Disney+ Hotstar') which can change externally.
await expect(newWin.getByAltText('Disney+ Hotstar')).toBeVisible()
await expect(newWin.getByRole('img',{name:'Disney+ Hotstar'})).toBeVisible()

const totalPages=newContext.pages()
console.log(totalPages.length)
})