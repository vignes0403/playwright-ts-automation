/*
 * Order / Track: PW-25
 * Topic: Data-Driven Testing (Array / JSON / CSV) & Serial Mode
 * Purpose: Runs parameterized tests from an inline string array, JSON file (fs + JSON.parse), and CSV file (csv-parse/sync + Data interface) under serial describe mode.
 * Key Concepts: test.describe.configure({mode:'serial'}), path.resolve(process.cwd(), ...), fs.readFileSync, JSON.parse, csv-parse/sync, interface Data
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Build fixture paths from process.cwd() via path.resolve() so moving spec folders does not break testdata/ lookups.
 * Run Command: npx playwright test tests/11-data-driven-and-parallel/DataDriven_Parallel.spec.ts
 */
import {test,expect} from '@playwright/test'
import * as fs from 'fs'
import * as path from 'path'
import {parse} from 'csv-parse/sync'

test.describe.configure({mode:'serial'})//parallel or default
test('verify group 1',async({})=>{
console.log('group 1')
})
test('verify group 1.1',async({})=>{
console.log('group 1,1')
})
test('verify group 2.1',async({})=>{
console.log('group 2,1')
})
//test data in array
const searchItems=['Whey','creatine','multivitamins','electrolytes']
for(let value of searchItems){
test(`amazon search for ${value}`,async({page})=>{
await page.goto('https://www.amazon.in/ref=nav_logo')
await page.locator('#twotabsearchtextbox').fill(value)
await page.locator('#nav-search-submit-button').click()
await page.waitForTimeout(3000)
// [CHANGED]: `tests/Additional/Download/screenshots/pageFor_${value}.png` -> `test-results/screenshots/pageFor_${value}.png` (redirect runtime screenshot to ignored test-results/)
await page.screenshot({path:`test-results/screenshots/pageFor_${value}.png`})
})
}




//json path
test.describe('Data driven Json',()=>{

// [CHANGED]: path.resolve(process.cwd(), 'tests', 'Upload', 'data.json') -> path.resolve(process.cwd(), 'testdata', 'data.json') (moved JSON fixture to testdata/)
const jsonDataPath = path.resolve(process.cwd(), 'testdata', 'data.json'); 
const jsonData=JSON.parse(fs.readFileSync(jsonDataPath,'utf-8'))//Array of strings 
for(const {email,password} of jsonData){
test(`verify json for this ${email}`,async ({page})=>{
await page.goto('https://demowebshop.tricentis.com/login')
const pass=page.locator('#Password')
const mail=page.locator('#Email')
const login=page.locator('input[class="button-1 login-button"]')
await pass.fill(password)
await mail.fill(email)
await login.click()
await page.waitForTimeout(3000)
// [CHANGED]: path.resolve(process.cwd(), 'tests', 'Download', 'screenshots', ...) -> path.resolve(process.cwd(), 'test-results', 'screenshots', ...) (redirect runtime screenshot to ignored test-results/)
const screenshotPath = path.resolve(process.cwd(), 'test-results', 'screenshots',`${email}.png`); 
await page.screenshot({path:screenshotPath})
})
}
})

test.describe('Data driven Csv',()=>{
// [CHANGED]: path.resolve(process.cwd(), 'tests', 'Upload', 'login_credentials.csv') -> path.resolve(process.cwd(), 'testdata', 'login_credentials.csv') (moved CSV fixture to testdata/)
const csvPath= path.resolve(process.cwd(), 'testdata', 'login_credentials.csv'); 
const rawCsvData =fs.readFileSync(csvPath,'utf-8')//Array of strings

interface Data{
email:string
password:string
}

const data:Data[]=parse(rawCsvData,
{
columns:true,
skip_empty_lines:true,
}
) 
 
for(const value of data){
// [CHECK MANUALLY]: Test title inside Data driven Csv says 'verify json' (copy-paste label), and screenshot overwrites JSON run's ${email}.png.
test(`verify json for this ${value.email}`,async ({page})=>{
await page.goto('https://demowebshop.tricentis.com/login')
const pass=page.locator('#Password')
const mail=page.locator('#Email')
const login=page.locator('input[class="button-1 login-button"]')
await pass.fill(value.password)
await mail.fill(value.email)
await login.click()
await page.waitForTimeout(3000)
// [CHANGED]: path.resolve(process.cwd(), 'tests', 'Download', 'screenshots', ...) -> path.resolve(process.cwd(), 'test-results', 'screenshots', ...) (redirect runtime screenshot to ignored test-results/)
const screenshotPath = path.resolve(process.cwd(), 'test-results', 'screenshots',`${value.email}.png`); 
await page.screenshot({path:screenshotPath})
})
}








})

