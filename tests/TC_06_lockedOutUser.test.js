import test from '../testFixtures/fixture'
import { expect } from '@playwright/test'
import { baseUrl, title } from '../config'

test.describe.parallel('@regression: Login as a locked out user to verify error message',() => {
        test('Login to App as a locked out user', async ({loginPage}) => {
			await test.step('open login page', async () => {
				await loginPage.openApp();
				await loginPage.loginPageLogo()
				expect(await loginPage.getTitle()).toBe(title)
				expect(await loginPage.getUrl()).toContain(baseUrl)
			})
			await test.step('verify username & password fields are visible on login page', async () => {
				await loginPage.usernameFieldVisible()
				await loginPage.passwordFieldVisible()
			})
			await test.step('log in as locked out user method', async () => {
				await loginPage.loginAsLockedOutUser();
			})
			await test.step('verify locked out error message is shown', async () => {
                await loginPage.verifyErrorMessage();
				await loginPage.VerifyLockedOutUserErrorMessage();
			})
            await test.step('verify user is still on login page', async () => {
                expect(await loginPage.getUrl()).toContain(baseUrl);
            })
            await test.step('dismiss error message', async () => {
                await loginPage.ClickErrorMessageCloseButton();
                expect(await loginPage.verifyErrorMessageisNotVisible());
            })
		}
	)})