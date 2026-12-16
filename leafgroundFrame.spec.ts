import {chromium, test , expect} from "@playwright/test"

test ("Leafground Frame Handling", async () => {

    let browser = await chromium.launch({headless:false,channel:"msedge"})
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://leafground.com/frame.xhtml")
    let allframes=page.frames()
    console.log("Total count of frames =" , allframes.length)


   let frame1= page.frameLocator('[src="default.xhtml"]')
   await frame1.getByRole("button",{name:"Click me"}).click()
   let frame1result=await frame1.getByRole("button").innerText()
   console.log(frame1result)
   expect (frame1result.includes("Hurray! You Clicked Me")).toBeTruthy()   // to assert the text after clicking the button
   let frame2=page.frameLocator('[src="page.xhtml"]').frameLocator('[src="framebutton.xhtml"]')
   await frame2.getByRole("button",{name:"Click me"}).click()
   let frame2result=await frame2.getByRole("button").innerText()
   console.log(frame2result)
   expect (frame2result.includes("Hurray! You Clicked Me")).toBeTruthy()  // to assert the text
   


   


})