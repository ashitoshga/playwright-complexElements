import { AuthLoginPage } from "./authLoginPg";
import { expect, test } from "@playwright/test"

test('Login API should return valid token', async({page})=>{
    const loginPg = new AuthLoginPage();
    const token = await loginPg.loginAndGetToken();

    await expect(token).toBeTruthy();
    console.log(token);
})