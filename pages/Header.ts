import {Page, Locator, Expect} from '@playwright/test';

export class Header{
    readonly page;
    readonly moduleHeaderText: Locator;

    constructor(page: Page){
        this.page=page;
        this.moduleHeaderText=page.locator('.oxd-topbar-header-breadcrumb-module');
    }
}