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
await page.screenshot({path:`tests/Additional/Download/screenshots/pageFor_${value}.png`})
})
}




//json path
test.describe('Data driven Json',()=>{

const jsonDataPath = path.resolve(process.cwd(), 'tests', 'Upload', 'data.json'); 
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
const screenshotPath = path.resolve(process.cwd(), 'tests', 'Download', 'screenshots',`${email}.png`); 
await page.screenshot({path:screenshotPath})
})
}
})

test.describe('Data driven Csv',()=>{
const csvPath= path.resolve(process.cwd(), 'tests', 'Upload', 'login_credentials.csv'); 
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
test(`verify json for this ${value.email}`,async ({page})=>{
await page.goto('https://demowebshop.tricentis.com/login')
const pass=page.locator('#Password')
const mail=page.locator('#Email')
const login=page.locator('input[class="button-1 login-button"]')
await pass.fill(value.password)
await mail.fill(value.email)
await login.click()
await page.waitForTimeout(3000)
const screenshotPath = path.resolve(process.cwd(), 'tests', 'Download', 'screenshots',`${value.email}.png`); 
await page.screenshot({path:screenshotPath})
})
}








})

