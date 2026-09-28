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


await singleLocation.setInputFiles('tests/Additional/Uploads/1776709958335.pdf')

await singlebtn.click()

await expect(singleVerify).toHaveText(/1776709958335/i)

//Waiting methods(Events specifically)
// multipleFilesInput
const MultiLocation =page.locator('#multipleFilesInput')
const Multibtn =page.getByRole('button',{name:'Upload Multiple Files'})
const MultiVerify= page.locator('#multipleFilesStatus')

await MultiLocation.setInputFiles(['tests/Additional/Uploads/1776709958335.pdf',
    'tests/Additional/Uploads/Declaration Form _ DCEIPB.pdf',
    'tests/Additional/Uploads/ketNotes.jpeg',
    'tests/Additional/Uploads/notes123.jpeg'
])
//tests/Additional\Uploads\1776709958335.pdf
await Multibtn.click()

await expect(MultiVerify).toHaveText(/ketNotes/i)


console.log('sucess')
})


import * as fs from 'fs'
test.only('verify file download', async({page})=>{

const [download]=await Promise.all([
page.waitForEvent('download'),
page.getByRole('button',{name:'Download File'}).click(),
])

expect(download.suggestedFilename()).toContain('sample.txt')

// save file in custom path
const downloadPath= "tests/Additional/Download/sample.txt"
//dynamic file name
const downloadPath1=`tests/Additional/Download/${download.suggestedFilename()}`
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

test.only('pdf verification page level', async({page})=>{
//open pdf when clicked a link

const [pdfPage]=await Promise.all([
page.context().waitForEvent('page'),
page.locator('button',{hasText:'Open PDF'}).click()
])


expect(pdfPage).toBeTruthy()



})