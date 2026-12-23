# Factech QA Automation Assignment

Modular test automation framework built with **Playwright (JavaScript, POM)** for Web UI and API testing, **Appium + WebdriverIO (JavaScript, POM)** for Mobile testing, and mapped **Manual Test Cases**.

## Project Structure

```text
factech-qa-assignment/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── apps/                        # Local APK ignored via .gitignore (not committed)
├── docs/
│   └── manual_test_cases.xlsx
├── mobile/
│   ├── config/
│   │   ├── wdio.android.conf.js
│   │   └── wdio.ios.conf.js
│   ├── pages/
│   │   ├── MobileLoginPage.js
│   │   └── MobileProductsPage.js
│   └── specs/
│       └── coreFlow.spec.js
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── services/
│   └── DummyJsonService.js
├── test-data/
│   └── testData.js
├── tests/
│   ├── api/
│   │   └── dummyjson.spec.js
│   ├── login.spec.js
│   └── purchase.spec.js
├── playwright.config.js
└── package.json

```
## Setup

```powershell
npm install
npx playwright install
```

## Web UI Automation (Playwright)

- **Target:** [Swag Labs](https://www.saucedemo.com/inventory.html) using Page Object Model (`pages/`, `tests/login.spec.js`, `tests/purchase.spec.js`)
- **Run command:**

```powershell
npx playwright test
```

## Mobile App Automation (Appium + WebdriverIO)

- **Target:** Android 14.0 (`emulator-5554` / `Medium_Phone_API_34`, Google APIs, `x86_64`) with `Android.SauceLabs.Mobile.Sample.app.apk` from [Sauce Labs Sample App Releases](https://github.com/saucelabs/sample-app-mobile/releases)
- **Android 17 note:** Android 17 (API 37) hit a system ANR during setup, so API 34 was used.
- **iOS reference:** `mobile/config/wdio.ios.conf.js` is included as a reference profile (XCUITest execution requires macOS + Xcode).
- **Run commands:**

```powershell
npx appium
npx wdio run ./mobile/config/wdio.android.conf.js
```

## API Automation (Playwright)

- **Target:** DummyJSON REST endpoints via `services/DummyJsonService.js` and `tests/api/dummyjson.spec.js`
- **Run command:**

```powershell
npx playwright test tests/api/dummyjson.spec.js
```

## Manual Test Cases

- Mapped in `docs/manual_test_cases.xlsx` covering Web, App, and API scenarios.
