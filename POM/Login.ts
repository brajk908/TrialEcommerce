import { Page,Locator } from "@playwright/test";

class Login{
    email:Locator
    password:Locator
    loginButton:Locator
    constructor(page:Page){
        this.email=page.getByPlaceholder("email@example.com",{exact:true})
        this.password = page.getByPlaceholder("enter your passsword",{exact:true})
        this.loginButton = page.locator('#login')
    }

    async loginPage(emailId:string,password:string){
        await this.email.fill(emailId)
        await this.password.fill(password)
        await this.loginButton.click()
    }
}

export default Login