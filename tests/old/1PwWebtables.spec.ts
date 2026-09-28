import{test,Locator,expect,Browser} from '@playwright/test'

test('verify webtable elements', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/', {waitUntil:'load'})

let table =page.locator('table[name="BookTable"]')
await expect(table).toBeVisible()

const tableRows=table.locator('tr')

// direct assertion
await expect(tableRows).toHaveCount(7)

let tableCount=await tableRows.count();
console.log(tableCount,"-> row count is")
expect(tableCount).toBe(7)


//count number of columns/headers

let tableHeaders=tableRows.locator('th')
expect(tableHeaders).toHaveCount(4)

// read all data from specific row


// let secondRow = await tableRows.nth(2).locator('td').all()//locator arrays
// await Promise.all(
//     secondRow.map(async (column)=>{
// console.log(await column.innerText())
// })


let secondRow = await tableRows.nth(2).locator('td').all()
await Promise.all(secondRow.map(async(col)=> await col.innerText()))

let allTableData = await tableRows.locator('td').all()
await Promise.all(allTableData.map(async(col)=> await col.innerText()))

// not so good for large tables, so we can use below approach to read all data from table
for(let value of allTableData){
    let val=await value.innerText()
    
    if(val.includes('Mukesh'))
        {
            // console.log(val)
        }
    }        
//book by particular row of data based on author name





//tableRows
let allContent=await tableRows.all()

let totalPrice=0
const mukestBooks:string[]=[]
for(let row of allContent.slice(1)){
let data=await row.locator('td').allInnerTexts()
// console.log(data)
let authorName=data[1]
let bookName=data[0]
let price=data[3]
if(authorName.includes('Mukesh')){

console.log(`Book name is ${bookName} and price is ${price}`)
mukestBooks.push(bookName)
console.log(mukestBooks)
}
let bookValue=parseInt(price)
totalPrice+=bookValue
}
console.log(`Total price of all books is ${totalPrice}`)
expect(mukestBooks).toHaveLength(2)
})