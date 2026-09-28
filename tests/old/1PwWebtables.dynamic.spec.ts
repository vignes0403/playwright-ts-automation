import{test,Locator,expect,Browser} from '@playwright/test'

test('verify pagination webtable elements', async({page})=>{

await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html', {waitUntil:'load'})
let webTable=page.locator('#example')
let webTableRows=page.locator('#example').locator('tbody tr')
await expect(webTable).toBeVisible()
let multiplePages:boolean=true
while(multiplePages){




}


















})