
import {test} from "@playwright/test"

test("Window Handling", async ({page,context}) => {


    await page.goto("https://www.leafground.com/window.xhtml")
    
    let childpagepromise = context.waitForEvent("page")

    await page.locator('[id="j_idt88:new"]').click()

    let childpage=await childpagepromise

    console.log("url is ", childpage.url())
    await childpage.waitForLoadState("domcontentloaded")
    console.log("childpage title is", await childpage.title())

    console.log("url is ", page.url())
    await page.waitForLoadState("domcontentloaded")
    console.log("page title is", await page.title())


    await childpage.locator('[id="email"]').fill("apree@gmail.com")
    await childpage.locator('[id="message"]').fill("Playwright window handling")


    





    

    
})