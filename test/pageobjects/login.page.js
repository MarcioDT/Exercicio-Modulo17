import { $ } from '@wdio/globals'

class LoginPage{

    //Using Accessibility Id to get the value
    get btnLogin(){
        return $('~Login')
    }
    get btnCreate(){
        return $('//android.widget.TextView[@text="Create"]')
    }

    get signUp(){
        return $('//android.widget.TextView[@text="Sign up"]')
    }
    get fName(){
        return $('//android.widget.EditText[@resource-id="firstName"]')
    }
    get lName(){
        return $('android=new UiSelector().text("Last Name")')
    }
    get pNumber(){
        return $('//android.widget.EditText[@resource-id="phone"]')
    }
    //Using Id to get the value
    get email(){
        return $('//android.widget.EditText[@resource-id="email"]')
    }
    //Using UiAutomator to get the value
    get password(){
        return $('android=new UiSelector().text("Password")')
    }
    get rPassword(){
        return $('//android.widget.EditText[@resource-id="repassword"]')
    }

    async login(email,password){
        await this.email.setValue(email)
        await this.password.setValue(password)
        await this.btnLogin.click()
    }

    async loginCreate(fName,lName,pNumber,email,password,rPassword,){
        await this.signUp.click();
        await this.fName.setValue(fName)
        await this.lName.setValue(lName)
        await this.pNumber.setValue(pNumber)
        await this.email.setValue(email)
        await this.password.setValue(password) 
        await this.rPassword.setValue(rPassword)
        await this.btnCreate.click()
    }
}

export default new LoginPage();
