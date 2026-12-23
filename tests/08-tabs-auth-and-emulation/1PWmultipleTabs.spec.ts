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

await expect(newWin.getByAltText('Disney+ Hotstar')).toBeVisible()
await expect(newWin.getByRole('img',{name:'Disney+ Hotstar'})).toBeVisible()

const totalPages=newContext.pages()
console.log(totalPages.length)
})