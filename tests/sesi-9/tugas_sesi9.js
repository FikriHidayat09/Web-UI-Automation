const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('SauceDemo Test with Hooks', function () {
    let driver;

    before(async function () {
        const options = new chrome.Options();
        options.addArguments('--incognito');
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
    });

    beforeEach(async function () {
        await driver.get('https://www.saucedemo.com');
        await driver.sleep(3000)
    });

    after(async function () {
        await driver.quit();
    });

    it('Berhasil login dan cek title halaman', async function () {
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');

        const inputUsername = await driver.findElement(By.css('[data-test="username"]'));
        const inputPassword = await driver.findElement(By.css('[data-test="password"]'));
        const buttonLogin = await driver.findElement(By.className('submit-button'));

        await inputUsername.sendKeys('standard_user');
        await inputPassword.sendKeys('secret_sauce');
        await buttonLogin.click();
        await driver.sleep(5000)

        const cartIcon = await driver.wait(
            until.elementLocated(By.className('shopping_cart_link')),
            10000
        );
        assert.ok(await cartIcon.isDisplayed());
    });

    it('Dapat mengurutkan produk berdasarkan harga dari tinggi ke rendah dan sebaliknya', async function () {
        const inputUsername = await driver.findElement(By.css('[data-test="username"]'));
        const inputPassword = await driver.findElement(By.css('[data-test="password"]'));
        const buttonLogin = await driver.findElement(By.className('submit-button'));

        await inputUsername.sendKeys('standard_user');
        await inputPassword.sendKeys('secret_sauce');
        await buttonLogin.click();
        await driver.sleep(3000)

        await driver.wait(until.elementLocated(By.css('[data-test="product-sort-container"]')), 5000);

        const dropdownHighToLow = await driver.findElement(By.xpath('//option[text()="Price (high to low)"]'));
        await dropdownHighToLow.click();
        await driver.sleep(3000);

        const dropdownLowToHigh = await driver.findElement(By.xpath('//option[text()="Price (low to high)"]'));
        await dropdownLowToHigh.click();
        await driver.sleep(3000);
    });
});