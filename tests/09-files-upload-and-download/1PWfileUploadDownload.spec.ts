/*
 * Order / Track: PW-23
 * Topic: File Uploads, Downloads & PDF Popup Tabs
 * Purpose: Uploads single and multiple files via setInputFiles(), captures a file download via waitForEvent('download') + saveAs(), verifies/cleans it with fs, and listens for PDF tab opens.
 * Key Concepts: setInputFiles, page.waitForEvent('download'), download.suggestedFilename(), download.saveAs(), fs.existsSync/unlinkSync, context.waitForEvent('page'), Promise.all
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Pair waitForEvent('download') and click() in Promise.all, and always verify uploaded/downloaded paths relative to project root.
 * Run Command: npx playwright test tests/09-files-upload-and-download/1PWfileUploadDownload.spec.ts
 */
import{test,Locator,expect,Browser} from '@playwright/test'
// import fs from 'fs'

test.beforeEach('verify - whether Url is live',async({page})=>{

    await page.goto('https://sdetqa.vercel.app/autoplay.html')
  
    await expect(page).toHaveURL(/autoplay/i)
})

test('verify file uploads', async({page})=>{
// singleFilesInput

const singleLocation =page.locator('#singleFileInput')
const singlebtn =page.getByRole('button',{name:'Upload Single File'})
const singleVerify= page.locator('#singleFileStatus')


// [CHANGED]: 'tests/Additional/Uploads/1776709958335.pdf' -> 'assets/uploads/1776709958335.pdf' (moved upload asset & fixed broken path)
await singleLocation.setInputFiles('assets/uploads/1776709958335.pdf')

await singlebtn.click()

await expect(singleVerify).toHaveText(/1776709958335/i)

//Waiting methods(Events specifically)
// multipleFilesInput
const MultiLocation =page.locator('#multipleFilesInput')
const Multibtn =page.getByRole('button',{name:'Upload Multiple Files'})
const MultiVerify= page.locator('#multipleFilesStatus')

// [CHANGED]: 'tests/Additional/Uploads/...' -> 'assets/uploads/...' (moved upload assets & fixed broken paths)
await MultiLocation.setInputFiles(['assets/uploads/1776709958335.pdf',
    'assets/uploads/Declaration Form _ DCEIPB.pdf',
    'assets/uploads/ketNotes.jpeg',
    'assets/uploads/notes123.jpeg'
])
//tests/Additional\Uploads\1776709958335.pdf
await Multibtn.click()

await expect(MultiVerify).toHaveText(/ketNotes/i)


console.log('sucess')
})


import * as fs from 'fs'
// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure and skips upload test above.
test.only('verify file download', async({page})=>{

const [download]=await Promise.all([
page.waitForEvent('download'),
page.getByRole('button',{name:'Download File'}).click(),
])

expect(download.suggestedFilename()).toContain('sample.txt')

// save file in custom path
// [CHANGED]: "tests/Additional/Download/sample.txt" -> "test-results/downloads/sample.txt" (redirect runtime download to ignored test-results/)
const downloadPath= "test-results/downloads/sample.txt"
//dynamic file name
// [CHANGED]: `tests/Additional/Download/${download.suggestedFilename()}` -> `test-results/downloads/${download.suggestedFilename()}` (redirect runtime download to ignored test-results/)
const downloadPath1=`test-results/downloads/${download.suggestedFilename()}`
await download.saveAs(downloadPath)

const fileExists=fs.existsSync(downloadPath)
expect(fileExists).toBeTruthy()

//file cleanup/delete in path
if(fileExists)
{
    fs.unlinkSync(downloadPath)
    console.log(fileExists)
}
else{
    console.log('failure')
}
})

// [CHECK MANUALLY]: test.only() left active; also uses {browser} without calling page.goto(), so click runs on about:blank.
test.only('pdf verification context level', async({browser})=>{
//open pdf when clicked a link

const context= await browser.newContext()
const page= await context.newPage()
const [pdfPage]=await Promise.all([
context.waitForEvent('page'),
page.locator('button',{hasText:'Open PDF'}).click()
])

expect(pdfPage).toBeTruthy()



})

// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure.
test.only('pdf verification page level', async({page})=>{
//open pdf when clicked a link

const [pdfPage]=await Promise.all([
page.context().waitForEvent('page'),
page.locator('button',{hasText:'Open PDF'}).click()
])


expect(pdfPage).toBeTruthy()



})