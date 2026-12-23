/*
 * Order / Track: PW-20
 * Topic: Shadow DOM & SVG Elements
 * Purpose: Locates a Shadow DOM section heading and counts/reads inline SVG chart elements on the practice page.
 * Key Concepts: Shadow DOM heading check, SVG element locators, count(), textContent()
 * QE Relevance: Good to know
 * Key Takeaway / Gotcha: Playwright's CSS/text locators pierce open Shadow DOM automatically without needing special shadowRoot helpers.
 * Run Command: npx playwright test tests/07-dialogs-frames-and-shadow-dom/ShadowDOM.spec.ts
 */
import{test,Locator,expect,Browser} from '@playwright/test'
import { Dialog } from '@playwright/test' 
// await page.screenshot({path:'tests/Download/screenshots/test1.png'})

test('shadow DOM',async({page})=>{//SVG-scaler Vector Graphics

await page.goto('https://sdetqa.vercel.app/autoplay')
const heading =page.locator('h3',{hasText:/shadow dom/i})
await expect(heading).toBeVisible()
await heading.scrollIntoViewIfNeeded()

// const shadowHost=page.locator('#shadow_host')
// await expect(page.getByRole('link',{name:/youtube/i})).toBeVisible()
})

//canvas not svg, automation impossible due to dynamic 

//SVG-scaler Vector Graphics
// selenium - special xpath function for svg ->name function for tag
// <circle class='shape'
// </circle>
// xpath -> //*[name()='circle']
test('SVG',async({page})=>{//SVG-scaler Vector Graphics
test.slow()
await page.goto('https://sdetqa.vercel.app/autoplay')

//bar chart validation
let svg1stElement =await page.locator('[class="shape"]').count()
console.log(svg1stElement)

console.log('-------------------------------------------------------------------------------')

let svg2ndElement =await page.locator('svg').nth(1).textContent()
// [CHECK MANUALLY]: svg2ndElement is string | null; calling .trim() without null guard can throw, and await on a string is redundant.
svg2ndElement=await svg2ndElement.trim()
console.log(svg2ndElement)

})