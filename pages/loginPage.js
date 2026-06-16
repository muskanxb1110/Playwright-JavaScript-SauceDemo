import BasePage from './basePage'
import { baseUrl } from '../config'
import { expect } from '@playwright/test'
import fs from 'fs'
import {
	loginPageLogo,
	username,
	password,
	loginButton,
	loginPageBotImage,
	loginCredentials,
	loginPasswordCredentials,
	loginErrorMessage,
	errorMessageCloseButton
} from '../pageobjects/loginPage'

import { errorMessage } from '../pageobjects/checkoutYourInformationPage'

const testData = JSON.parse(fs.readFileSync(`./data/users.json`, `utf-8`))

class LoginPage extends BasePage {
	constructor(page) {
		super(page)
	}

	async openApp() {
		await super.open(baseUrl)
		return await super.waitForPageLoad()
	}

	async loginPageLogo() {
		return await this.isElementVisible(loginPageLogo, testData.notVisibleText)
	}

	async usernameFieldVisible() {
		return await this.isElementVisible(username, testData.notVisibleText)
	}

	async passwordFieldVisible() {
		return await this.isElementVisible(password, testData.notVisibleText)
	}

	async loginButtonIsEnabled() {
		return await this.isElementEnabled(loginButton, testData.notEnabledText)
	}

	async botImageVisible() {
		return await this.isElementEnabled(
			loginPageBotImage,
			testData.notVisibleText
		)
	}

	async loginCredentialsVisible() {
		return await this.isElementEnabled(
			loginCredentials,
			testData.notVisibleText
		)
	}

	async passwordCredentialsVisible() {
		return await this.isElementEnabled(
			loginPasswordCredentials,
			testData.notVisibleText
		)
	}

	async loginAsStandardUser() {
		await this.waitAndFill(username, testData.standard_user)
		await this.waitAndFill(password, testData.password)
		await this.waitAndClick(loginButton)
	}

	async loginAsStandardUserwithInvalidCredentials() {
		await this.waitAndFill(username, testData.standard_user)
		await this.waitAndFill(password, testData.invalidpassword)
		await this.waitAndClick(loginButton)
	}

	async loginAsStandardUserwithEmptyCredentials() {
		await this.waitAndFill(username, testData.empty_user)
		await this.waitAndFill(password, testData.empty_password)
		await this.waitAndClick(loginButton)
	}

	async loginAsStandardUserwithEmptyUser() {
		await this.waitAndFill(username, testData.empty_user)
		await this.waitAndFill(password, testData.password)
		await this.waitAndClick(loginButton)
	}

	async loginAsStandardUserwithEmptyPassword() {
		await this.waitAndFill(username, testData.standard_user)
		await this.waitAndFill(password, testData.empty_password)
		await this.waitAndClick(loginButton)
	}

	async loginAsPerformanceGlitchUser() {
		await this.waitAndFill(username, testData.performance_glitch_user)
		await this.waitAndFill(password, testData.password)
		await this.waitAndClick(loginButton)
	}

	async loginAsProblemUser() {
		await this.waitAndFill(username, testData.problem_user)
		await this.waitAndFill(password, testData.password)
		await this.waitAndClick(loginButton)
	}

	async loginAsLockedOutUser() {
		await this.waitAndFill(username, testData.locked_out_user)
		await this.waitAndFill(password, testData.password)
		await this.waitAndClick(loginButton)
	}

	async verifyErrorMessage() {
		return await this.isElementVisible(loginErrorMessage, testData.notVisibleText)
	}

	async VerifyLockedOutUserErrorMessage() {
		return await this.verifyElementText(
			errorMessage,
			testData.errorMessageLockedOutUser
		)
	}

	async VerifyInvalidCredentialsErrorMessage() {
		return await this.verifyElementText(
			loginErrorMessage,
			testData.errorMessageInvalidCredentials
		)
	}

	async VerifyEmptyCredentialsErrorMessage() {
		return await this.verifyElementText(
			loginErrorMessage,
			testData.errorMessageInvalidCredentials
		)
	}

	async ClickErrorMessageCloseButton() {
		await this.waitAndClick(errorMessageCloseButton)
	}

	async verifyErrorMessageisNotVisible() {
		await expect(this.page.locator(errorMessage)).not.toBeVisible();
	}
}
export default LoginPage
