import {test,expect} from '@playwright/test'


 //without test case name, checks entire test folder for tags & groups
//  npx playwright test -g "Group 2" 
// --grep or -g 
test.describe('Group 1', ()=> {

test('verify group 1',async({})=>{
console.log('group 1')
})

test('verify group 1.1',async({})=>{
console.log('group 1,1')
})

})

test.describe('Group 2', ()=> {

test('verify group 2',async({})=>{
console.log('group 2')
})

test('verify group 2.1',async({})=>{
console.log('group 2.1')
})

})

test.describe('Test Suite', ()=>{

test('verify group',async({page})=>{
console.log('Suite test')
})
})




// npx playwright test 1PWTagsAnnotation.spec.ts --grep '@smoke'
// executes either of those tags present in TC
//                 --grep or -g both denotes group
//                 without test case name, checks entire test folder for tags & groups
// npx playwright test -g '@smoke'


test('verifying',{tag:'@smoke'},async({})=>{
console.log('smoke')
})


test('verify2',{tag:'@sanity'},async({})=>{
console.log('sanity')
})


test('verify3',{tag:'@regression'},async({})=>{
console.log('regression')
})

// npx playwright test 1PWTagsAnnotation.spec.ts --grep '@vi|@roc'
// executes either of those tags present in TC

test('verify4',{tag:'@vi'},async({})=>{
console.log('vi')
})


test('verify5',{tag:'@roc'},async({})=>{
console.log('roc')
})


test('verify6',{tag:'@anvi'},async({})=>{
console.log('anvi')
})

test('verify7',{tag:['@vi','@roc']},async({})=>{
console.log('vi roc')
})


test('verify8',{tag:['@roc','@anvi','@kk']},async({})=>{
console.log('roc & anvi kk')
})

test('verify9.1',{tag:['@roc','@anvi']},async({})=>{
console.log('roc & anvi')
})
// npx playwright test 1PWTagsAnnotation.spec.ts --grep '(?=.*@vi)(?=.*@anvi)' 
//and '(?=.*@vi)(?=.*@anvi)'
test('verify9',{tag:['@anvi','@vi','@jj']},async({})=>{
    console.log('@anvi @vi @jj')
})

// test.fixme()
// test.slow()
// // test.only()
// test.skip()
// test.fail()