import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

const VALID_USERNAME = 'tomsmith';
const VALID_PASSWORD = 'SuperSecretPassword!';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('logs in successfully with valid credentials', async ({ page }) => {
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);

    await expect(page).toHaveURL(/\/secure/);
    await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
    await expect(loginPage.logoutButton).toBeVisible();
  });

  test('shows error message for invalid username', async ({ page }) => {
    await loginPage.login('wronguser', VALID_PASSWORD);

    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
  });

  test('shows error message for invalid password', async ({ page }) => {
    await loginPage.login(VALID_USERNAME, 'wrongpassword');

    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.flashMessage).toContainText('Your password is invalid!');
  });

  test('logs out successfully after logging in', async ({ page }) => {
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    await expect(page).toHaveURL(/\/secure/);

    await loginPage.logout();

    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.flashMessage).toContainText('You logged out of the secure area!');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
