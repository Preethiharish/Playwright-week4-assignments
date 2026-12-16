import {chromium,test,expect} from "@playwright/test"

test ("Leaftap Window handling", async () => {

let browser = await chromium.launch({headless:false})
let context1 = await browser.newContext()
let page = await context1.newPage()

await page.goto("http://leaftaps.com/opentaps/control/main")

await page.locator("#username").fill("demosalesmanager")
await page.locator("#password").fill("crmsfa")
await page.locator(".decorativeSubmit").click()
await page.locator(".crmsfa").click()
await page.locator('//a[text()="Leads"]').click()
await page.locator('//a[text()="Merge Leads"]').click()

let [newpage] = await Promise.all([context1.waitForEvent("page"),page.getByAltText("Lookup").nth(0).click()])
//destructuring array to extract the new page object / ignores void from click() action

await newpage.getByText("10055",{exact:true}).click()

let [newpage1] = await Promise.all([context1.waitForEvent("page"),page.getByAltText("Lookup").nth(1).click()])

await newpage1.getByText("10058",{exact:true}).click()

page.on("dialog", async (alert) => {
    console.log(alert.message())
    console.log(alert.type())
    alert.accept()
})

await page.locator('//a[text()="Merge"]').click()
await page.waitForLoadState("domcontentloaded")
console.log(page.url())
console.log(await page.title())












})