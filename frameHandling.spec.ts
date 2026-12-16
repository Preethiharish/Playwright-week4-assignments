import {test} from "@playwright/test"

test ("Frame handling" , async ({page}) => {

await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
let pageFrame=page.frameLocator('//iframe[@id="iframeResult"]')
  
  page.on('dialog' , async (alert) => {           // to handle the dialog/alert - register listerner first
  console.log("alert type is ", alert.type())
  console.log("alert message is ", alert.message())
  //await alert.accept()   // to press the ok button 
  await alert.dismiss()   // to press the cancel button
    })

await pageFrame.locator('//button[text()="Try it"]').click()
console.log(await pageFrame.locator('[id="demo"]').innerText())  // to get the text once the alert is closed

})


