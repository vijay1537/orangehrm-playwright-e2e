import { Page, Locator, expect } from '@playwright/test';


export class Spinner {
    readonly spinner: Locator;
    constructor(page: Page) {
        this.spinner = page.locator('.oxd-loading-spinner'); 
    }
    async waitToHide() {
        await expect(this.spinner).toHaveCount(0, { timeout: 15000 }); 
    }
}