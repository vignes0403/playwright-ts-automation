/*
 * Order / Track: PW-09
 * Topic: Static Select Dropdowns & List Validation
 * Purpose: Tests native <select> single/multi-select options, option counting, slice-safe sorting, duplicate detection via Set, and Map lookups.
 * Key Concepts: selectOption (label/value/index), allTextContents, slice().sort(), localeCompare, Set<string>, Map<string, boolean|number>
 * QE Relevance: Core for QE
 * Key Takeaway / Gotcha: Use .slice().sort() or [...arr].sort() before comparing sorted order because Array.sort() mutates the original array in place.
 * Run Command: npx playwright test tests/03-forms-and-dropdowns/1PwDropdownsStatic.spec.ts
 */
//list or dropdowns
import{test, expect, Locator, Browser} from '@playwright/test'

test ('verify dropdowns', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil:'load'})

// await page.locator('#country').selectOption('India')//pass visible text
// await page.waitForTimeout(2000)
// //or
// await page.locator('#country').selectOption({label:'France'})//pass label attribute
// await page.waitForTimeout(2000)

// await page.locator('#country').selectOption({value:'uk'})//pass value attribute
// await page.waitForTimeout(2000)

// await page.locator('#country').selectOption({index:9})//pass index position
// await page.waitForTimeout(2000)

//check or count no of options in dropdowns

let options:Locator= page.locator('#country>option')

await expect(options).toHaveCount(10)

//textcontent of one element or alltextcontent for more than one

let optionstext :string[]=await options.allTextContents()


//remove /n & trim and place in a array
let updatedOptions:string[] =optionstext.map((para)=>{

    let updated:string =para.replaceAll('\n','')
    let trimmed =updated.trim()
return trimmed
})








// check a particular option present in Dropdown
expect(updatedOptions).toContain('India')

//print options
for(let value of updatedOptions){
console.log(value)

}
})
//sorted? ascending or descending (multi select dropdown or list)

test ('verify list dropdowns', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/',{waitUntil:'load'})

await page.locator('#colors').selectOption(['Red'])//visible text
await page.waitForTimeout(2000)

const activeValueIs = await page.locator('#colors').inputValue();
// [CHECK MANUALLY]: .toBe() checks strict equality with a RegExp object instead of .toMatch().
expect(activeValueIs).toBe(/red/i);

await page.locator('#colors').selectOption([{label:'Red'},{label:'Blue'},{label:'Green'}])//label
await page.waitForTimeout(2000)


await page.locator('#colors').selectOption(['yellow','white'])//value attributes text
await page.waitForTimeout(2000)

await page.locator('#colors').selectOption([{index:1},{index:2},{index:4}])//multiselect using index
await page.waitForTimeout(2000)

// options in list
let listoptions:Locator= page.locator('#colors')
// [CHECK MANUALLY]: Missing await, and #colors matches 1 <select> element instead of '#colors option' (7 options).
expect(listoptions).toHaveCount(7)

let allContent= await listoptions.allTextContents()//for all text availalbe in DOM
let VisibletextContnent= await listoptions.allInnerTexts()//for all text visible in screen


let listOptionstext :string[]=(await listoptions.allTextContents()).map(text=>text.trim())
console.log(listOptionstext)
expect(listOptionstext).toContain('Blue')//check blue in the string[]

// for loop - print all options

//duplicates, sorted?


// sorting for numericals ascending order
// without slice
// let list1=[100,90,20,5]
// let listing1=list1.sort((a,b)=>a-b)
// console.log('without slice',listing1) 

// let list3=[100,90,20,5]
// let listing3=list3.slice().sort((a,b)=>a-b)
// console.log('ascending',listing3) 
// // sorting for numericals descending order
// let list2=[100,90,20,5]
// let listing2=list2.slice().sort((a,b)=>b-a)
// console.log('descending',listing2) 

//sort updates original array(slice method creates new array, protects the original)

let i=['carrot','banana','apple']
console.log(i)
let j=i.slice().sort() //let j=i.sort()
console.log(i)
console.log(j)

//or [...] spread operator
let ii=['bear','zebra','elephant']
console.log(ii)
// let jj=[...ii].sort()
let jj=ii.sort()
console.log(ii)
console.log(jj)

// [CHECK MANUALLY]: ii.sort() mutates ii in place and returns ii, so ii !== jj is always false.
if(ii!==jj){
    console.log(ii,'original && sorted',jj )
}else
{
// throw new Error("list issue");
expect(ii).toEqual(jj)
}


//remove duplicates


let a =['carrot','banana','mango','carrot','banana']
console.log(a)
//set to remove duplicates and have unique values
let newSet=new Set(a)
console.log(newSet)

// add unique values in a set and have the duplicates in a separate array
let mySet= new Set<string>()
let duplicates:string[]=[];

for (let value of a){
if(mySet.has(value))
    {   
duplicates.push(value)
    }
else{
mySet.add(value)
    }
}
console.log('unique values ->',mySet)
console.log('duplicates ->',duplicates)


// expect(a.length,'duplicates found').toBe(newSet.size)

// expect.soft(a,"testing soft assertion").toBe(b)



//Sort words
let rawUIList = ["United States", "canada", "australia"];

// Still use slice() to protect the original array!
let sortedList = rawUIList.slice().sort((a,b)=>a.localeCompare(b)); 

console.log(sortedList); 
// Output: [ 'Australia', 'Canada', 'United States' ]

// alphanumeric

let files = ["file 10", "File 21", "File 01"];
let sortedFiles = files.slice().sort((a, b) => 
    a.localeCompare(b, undefined, { numeric: true })
);

console.log(sortedFiles); 



let tfMap = new Map<string, boolean>();
tfMap.set('Xbox series s', true);
tfMap.set('Xbox series X', false);
tfMap.set('PS5', false);

let myConsole = /xbox/i;

// Convert Map keys to an array, then test if ANY key matches the regex
let hasXbox = Array.from(tfMap.keys()).some(key => myConsole.test(key));//.test ->true/false 

if (hasXbox) {
    console.log(true); // Now this will print true!
} else {
    console.log(false);
}




//expect(tfMap.has(myConsole)).toBeTruthy














let newMap = new Map<string,number>()
newMap.set('vi',120)
newMap.set('vi2',110)
newMap.set('vi3',130)
newMap.set('vi',1200)

let productName='VI'
productName= productName.toLowerCase()
// expect(newMap.has(productName)).toBeTruthy()

// console.log(newMap.get(productName))



const activeValue = await page.locator('#colors').inputValue();
// [CHECK MANUALLY]: #colors holds color values rather than 'us', so this assertion fails.
expect(activeValue).toBe('us');


// The Imposter Dropdowns (Custom UI)

// await page.locator('.custom-dropdown-trigger').click();
// await page.locator('.custom-dropdown-menu li', { hasText: 'Canada' }).click();

// await page.waitForTimeout(2000)
})

// [CHECK MANUALLY]: test.only() left active — triggers forbidOnly CI failure and skips all other tests.
test.only ('verify dropdown', async({page})=>{

await page.goto("https://www.globalsqa.com/demo-site/select-dropdown-menu/", {waitUntil:'load'})
//'commit''load''domcontentloaded'
let dropdown =page.locator('div[rel-title="Select Country"] select')
await dropdown.click();
await dropdown.selectOption('Albania')
// await page.waitForTimeout(6000)
let activeValue=await dropdown.inputValue();
// ✅ Passes and auto-waits for the dropdown to have this value
await expect(dropdown).toHaveValue(/alb/i);

})