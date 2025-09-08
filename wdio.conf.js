export const config = {

    //runner: 'local',
    //port: 4723,

    user: 'oauth-medtf18-ca583',
    key: 'ea9e50cc-12d5-4338-b4bd-bcde6e3ecba3',
    hostname: 'ondemand.us-west-1.saucelabs.com',
    port: 443,
    baseUrl: 'wd/hub',


    specs: [
        './test/specs/**/*.js'
    ],

    maxInstances: 1,

    capabilities: [
        // {
        //      platformName: 'Android',
        //     'appium:deviceName': 'ebac',
        //     'appium:platformVersion': '15.0',
        //     'appium:automationName': 'UiAutomator2',
        //     'appium:app': `${process.cwd()}/app/ebacshop.apks`,
        //     //'appium:app': 'C:/repositorio/Modulo17/app/ebacshop.apks',
        //     'appium:appWaitActivity': '.MainActivity',
        //     'appium:disableIdLocatorAutocompletion': true,
        // }

        {
            platformName: 'Android',
            'appium:app': 'storage:filename=ebacshop.aab', 
            'appium:deviceName': 'Samsung Galaxy A23 5G',
            'appium:platformVersion': '13',
            'appium:automationName': 'UiAutomator2',
            'appium:disableIdLocatorAutocompletion': true,
            'sauce:options': {   
                //appiumVersion: '2.11.0',             
                build: 'appium-build-Teste-Exercicio',
                name: 'Ebac Shop Test Exercicio',
                deviceOrientation: 'PORTRAIT',
            },
        }



    ],

    logLevel: 'info',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    framework: 'mocha',    
    reporters: ['spec',    
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        //if (error) {
        //    await driver.takeScreenshot();
        //}
        await driver.takeScreenshot();
    }
}
