import { $ } from '@wdio/globals'

class ProfilePage {
    async profileName(name){
        return await $(`//android.widget.TextView[@text="${name}"]`)
    }

    async profileCreate(create){
        return await $(`//android.widget.TextView[@text="${create}"]`)
    }

}

export default new ProfilePage();
