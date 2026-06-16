import test from '../testFixtures/fixture'
import { expect } from '@playwright/test'
import { landingPageUrl, tShirtRed, backPack, onesie, fleeceJacket } from '../config'

test.describe.parallel('@regression: Sort Filter Validation scenarios',() => {
    test.beforeEach(async ({ loginPage, productsPage}) => {
        await loginPage.openApp()
		await loginPage.loginPageLogo()
        await loginPage.loginAsStandardUser()
        expect(await productsPage.getUrl()).toContain(landingPageUrl) 
        await productsPage.shoppingCartLink()
        await productsPage.productSortContainerVisible()
    })
    test('verify default sort is name a to z', async ({ productsPage }) => {
        await test.step('sort name a to z', async () => {
        const firstItem = await productsPage.getFirstItemFromInventory()
        expect(firstItem).toContain(backPack)
        const lastItem = await productsPage.getLastItemFromInventory()
        expect(lastItem).toContain(tShirtRed)
        })
    })
    test('select product sort container to sort name z to a', async ({ productsPage }) => {
        await test.step('sort name z to a', async () => {
            await productsPage.selectZAFromDropDown()
            const firstItem = await productsPage.getFirstItemFromInventory()
            expect(firstItem).toContain(tShirtRed)
            const lastItem = await productsPage.getLastItemFromInventory()
            expect(lastItem).toContain(backPack)
        })
    })
    test('select product sort container to sort price low to high', async ({ productsPage }) => {
        await test.step('sort price low to high', async () => {
            await productsPage.selectLowToHighFromDropDown()
            const firstItem = await productsPage.getFirstItemFromInventory()
            expect(firstItem).toContain(onesie)
            const lastItem = await productsPage.getLastItemFromInventory()
            expect(lastItem).toContain(fleeceJacket)
        })
    })
    test('select product sort container to sort price high to low', async ({ productsPage }) => {
        await test.step('sort price high to low', async () => {
            await productsPage.selectHighToLowFromDropDown()
            const firstItem = await productsPage.getFirstItemFromInventory()
            expect(firstItem).toContain(fleeceJacket)
            const lastItem = await productsPage.getLastItemFromInventory()
            expect(lastItem).toContain(onesie)
        })
    })
})