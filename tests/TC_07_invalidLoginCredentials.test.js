import test from '../testFixtures/fixture'
import { expect } from '@playwright/test'
import { baseUrl, title } from '../config'
import { errorMessage } from '../pageobjects/checkoutYourInformationPage'

test.describe.parallel('@smoke: Login error scenarios',() => {
        test('Login to App as a standard user with invalid fields', async ({loginPage}) => {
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
			await test.step('log in as standard user method', async () => {
				await loginPage.loginAsStandardUserwithInvalidCredentials();
			})
			await test.step('verify standard error message is shown', async () => {
                await loginPage.verifyErrorMessage();
				await loginPage.VerifyInvalidCredentialsErrorMessage();
			})
            await test.step('verify user is still on login page', async () => {
                expect(await loginPage.getUrl()).toContain(baseUrl);
            })
            await test.step('dismiss error message', async () => {
                await loginPage.ClickErrorMessageCloseButton();
                expect(await loginPage.verifyErrorMessageisNotVisible());
            })
		})

		test('Login to App as a standard user with empty user & pass fields', async ({loginPage}) => {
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
			await test.step('log in as standard user method', async () => {
				await loginPage.loginAsStandardUserwithEmptyCredentials();
			})
			await test.step('verify standard error message is shown', async () => {
                await loginPage.verifyErrorMessage();
				await loginPage.VerifyEmptyCredentialsErrorMessage();
			})
            await test.step('verify user is still on login page', async () => {
                expect(await loginPage.getUrl()).toContain(baseUrl);
            })
            await test.step('dismiss error message', async () => {
                await loginPage.ClickErrorMessageCloseButton();
                expect(await loginPage.verifyErrorMessageisNotVisible());
            })
		})

		test('Login to App as a standard user with empty user field', async ({loginPage}) => {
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
			await test.step('log in as standard user method', async () => {
				await loginPage.loginAsStandardUserwithEmptyUser();
			})
			await test.step('verify standard error message is shown', async () => {
                await loginPage.verifyErrorMessage();
				await loginPage.VerifyEmptyCredentialsErrorMessage();
			})
            await test.step('verify user is still on login page', async () => {
                expect(await loginPage.getUrl()).toContain(baseUrl);
            })
            await test.step('dismiss error message', async () => {
                await loginPage.ClickErrorMessageCloseButton();
                expect(await loginPage.verifyErrorMessageisNotVisible());
            })
		})

		test('Login to App as a standard user with empty password field', async ({loginPage}) => {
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
			await test.step('log in as standard user method', async () => {
				await loginPage.loginAsStandardUserwithEmptyPassword();
			})
			await test.step('verify standard error message is shown', async () => {
                await loginPage.verifyErrorMessage();
				await loginPage.VerifyEmptyCredentialsErrorMessage();
			})
            await test.step('verify user is still on login page', async () => {
                expect(await loginPage.getUrl()).toContain(baseUrl);
            })
            await test.step('dismiss error message', async () => {
                await loginPage.ClickErrorMessageCloseButton();
                expect(await loginPage.verifyErrorMessageisNotVisible());
            })
		})
})