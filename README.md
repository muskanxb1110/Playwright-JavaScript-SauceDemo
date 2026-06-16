### Playwright Test Runner With JavaScript

An example project demonstrating automation of playwright tests using page object design pattern framework.

### Forked & Extended By

> This project is forked from [JayKishoreDuvvuri's Playwright-JavaScript-SauceDemo](https://github.com/JayKishoreDuvvuri/Playwright-JavaScript-SauceDemo) and extended with additional test cases and bug fixes.

#### Application Under Test

We are using https://www.saucedemo.com/ as the Application Under Test. This App is a **React.js** Frontend

- URL: https://www.saucedemo.com/ 
- OS : macOS 
- IDE : Visual Studio Code
 
#### Scenarios

> **Note:** TC_01 through TC_05 are based on the original repository. Bug fixes and enhancements were applied including selector fixes, URL updates, and smoke/regression tagging. TC_06 through TC_08 were written from scratch by Muskan Behera.

```bash
Scenario 1: Login as a standard user to verify the products page and logout
Tag: @smoke @regression
Testname: TC_01_productPage.test.js

Description: Verifies all elements on the login and products page, sorting functionality, 
social channel links (Twitter/X, Facebook, LinkedIn), About page navigation, and logout flow.
Bug fixes applied: Twitter URL updated (twitter.com → x.com), broken selector fixed for 
product sort container, networkidle timeout removed for social link tests.
```

```bash
Scenario 2: Login as a standard user to complete the checkout workflow
Tag: @regression
Testname: TC_02_checkoutWorkflow.test.js

Description: Happy path test — verifies full checkout workflow including sorting, 
adding to cart, checkout form validation, and order completion.
```

```bash
Scenario 3: Standard user selects product, Performance Glitch user completes checkout
Tag: @regression  
Testname: TC_03_checkoutWithSUandPGU.test.js

Description: Multi-user workflow — Standard user verifies products and adds items,
Performance Glitch user completes the checkout process.
```

```bash
Scenario 4: Problem user adds to cart, Performance Glitch user completes checkout
Tag: @regression
Testname: TC_04_checkoutWithPUandPGU.test.js

Description: Problem user attempts checkout but hits lastname error, logs out.
Performance Glitch user completes the workflow.
Enhancement: Added broken backpack image verification for problem_user.
```

```bash
Scenario 5: Locked out user verifies error, Performance Glitch user adds to cart, Standard user completes checkout
Tag: @regression
Testname: TC_05_checkoutWithPGUandSU.test.js

Description: Three-user workflow testing locked out error message, cart persistence 
across sessions, and full checkout completion.
```

```bash
Scenario 6: Locked out user login error message verification
Tag: @regression
Testname: TC_06_lockedOutUser.test.js
Added by: Muskan Behera

Description: Verifies locked out user sees correct error message, remains on login page,
and can dismiss the error message.
```

```bash
Scenario 7: Login error scenarios — invalid and empty credentials
Tag: @smoke
Testname: TC_07_invalidLoginCredentials.test.js
Added by: Muskan Behera

Description: 4 test cases covering invalid credentials, empty username and password fields,
empty username only, and empty password only. Verifies correct error messages and dismissal.
```

```bash
Scenario 8: Product sort filter validation
Tag: @regression
Testname: TC_08_sortFilterValidation.test.js
Added by: Muskan Behera

Description: 4 test cases verifying all sort options — default A-Z, Z-A, price low-to-high,
and price high-to-low. Uses beforeEach for efficient test setup.
```

#### Installation

Install the dependencies and devDependencies to run the test.

- Clone (OR) Download this repo as zip folder on to your local machine
- Navigate to project's directory on terminal and run the following commands:

Clone the repository

```bash
git clone https://github.com/muskanxb1110/Playwright-JavaScript-SauceDemo.git

```

Install dependencies

```bash
npm install
npx playwright install
```

#### Run application

Run tests in Parallel chrome

```bash
npm run test:chrome - For tests only on chrome browser
```

Run tests in Parallel firefox

```bash
npm run test:firefox - For tests only on firefox browser
```

Run tests in Parallel safari

```bash
npm run test:safari - For tests only on safari browser
```

Run tests in Parallel edge

```bash
npm run test:edge - For tests only on edge browser
```

Run tests in Parallel on all browsers (chrome, safari, edge and firefox)

```bash
npm run test  - For tests only on all browsers
```

#### Playwright Test Report 

```bash
Html-test-report :
npm run test:chrome (OR)  npm run test:edge (OR) npm run html-report
```
