import { $ } from '@wdio/globals'

class HomePage {
    async openMenu(menu){
        await $(`id:tab-${menu}`).click();
    }

    async openMenuNew(){
        //return await $(`//android.widget.TextView[@text="${menu}"]`)
        this.btnMenu.click();
    }

    get btnMenu(){
        return $(`//android.widget.TextView[@text="Profile"]`)
    }
}


export default new HomePage();
