import { expect, driver } from '@wdio/globals'
import homePage from '../pageobjects/home.page.js'
import loginPage from '../pageobjects/login.page.js'
import profilePage from '../pageobjects/profile.page.js'


describe('My Login application', () => {

    it('create a new user login', async()=>{
        //await driver.pause(5000)

        //await homePage.openMenu('profile')
        await homePage.openMenuNew('profile')
        await driver.pause(5000)
        await loginPage.loginCreate('Marcio','Filho','99999999','marcio20@ebac.com.br','123','123')

    })


    it('should login with valid credentials', async () => {
        //await homePage.openMenu('profile')
        //expect((await profilePage.profileName('Filho Marcio')).isDisplayed()).toBeTruthy()
        await driver.pause(5000)
        expect((await profilePage.profileCreate('Ebac Store')).isDisplayed()).toBeTruthy()
        //await loginPage.login('cliente@ebac.art.br','GD*peToHNJ1#c$sgk08EaYJQ')
        //await homePage.openMenu('profile')
        //expect((await profilePage.profileName('EBAC Cliente')).isDisplayed()).toBeTruthy()
    })


})

