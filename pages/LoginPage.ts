import {Page, Locator} from '@playwright/test';

export class LoginPage{
    readonly page;
    readonly userNameInput: Locator;
    readonly passwordInput:Locator;
    readonly loginBtn: Locator;
    readonly userNameEmptyError: Locator;
    readonly passwordEmptyError: Locator;
    readonly invalidLoginError: Locator;
    readonly loginHeaderText: Locator;

    constructor (page: Page){
        this.page=page;
        this.userNameInput=page.getByPlaceholder("Username");
        this.passwordInput=page.getByPlaceholder("Password");
        this.loginBtn=page.getByRole("button",{name:'Login'});
        this.userNameEmptyError=page.locator('.oxd-form-row').filter({hasText:'Username'}).locator('.oxd-input-field-error-message');
        this.passwordEmptyError=page.locator('.oxd-form-row').filter({hasText:'Password'}).locator('.oxd-input-field-error-message');
        this.invalidLoginError=page.locator('.oxd-alert-content--error');
        this.loginHeaderText=page.getByRole('heading',{name:'Login'});
    }

    async goto(){
        await this.page.goto("/");
    }

    async login(userName: string, password: string){
        await this.userNameInput.fill(userName);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }

}