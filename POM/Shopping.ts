import { Page, Locator } from "@playwright/test";

class Shopping{
    page:Page
    addToCart:Locator

    constructor(page:Page){
        this.page = page
        this.addToCart = page.locator(`//button[text()=' Add To Cart']`)
        
    }

    async cart(products:number[]){
        for(let value of products){
            await this.addToCart.nth(value).click({clickCount:2})
        }
        
    } 
}

export default Shopping