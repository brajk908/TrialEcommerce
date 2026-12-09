import { test, expect } from '@playwright/test'
import data from '../DDT/data.json'
import Login from '../POM/Login'
import Shopping from '../POM/Shopping'


test("Trial automation", async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')

    let log = new Login(page)
    await log.loginPage(data.email, data.password)

    let listOfProduct = data.products
    let products: number[] = []
    for (let value of Object.values(listOfProduct)) {
        products.push(value)
    }
    let shop = new Shopping(page)
    await shop.cart(products)
    await page.locator(`//button[@routerlink="/dashboard/cart"]`).click()

    await page.waitForTimeout(5000)

})