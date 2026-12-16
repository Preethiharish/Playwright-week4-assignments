    import {test} from "@playwright/test"

    test ("Enum" , async ({page}) => {

        enum Environment { 
            "LOCAL" ,
            "DEVELOPMENT",
            "STAGING" ,
            "PRODUCTION"}
        
    function runTests (softdevprocess:Environment):void {

    if (softdevprocess===Environment.LOCAL)
    {
        console.log("test running in local environment")
    }
    else if (softdevprocess===Environment.DEVELOPMENT)
    { 
    console.log("test running in developement environment")
    console.log(Environment.DEVELOPMENT)   // to print the enum value (for learning purpose)
    }
    else if  (softdevprocess===Environment.STAGING)
    {
        console.log("test running in staging environment")
    }
    else if  (softdevprocess===Environment.PRODUCTION)
    {
        console.log("test running in production environment")
    }
    else
    {
        console.log("test execution has not started")
    }
    }
    runTests(Environment.DEVELOPMENT)
    })
