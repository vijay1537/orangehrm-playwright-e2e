import {Page, Locator} from '@playwright/test';

export class DashboardPage{
    readonly page;
    readonly helpBtn: Locator;

    constructor(page: Page){
        this.page=page;
        this.helpBtn=page.getByTitle('Help');
    }

    async helpPageOpening(){
        const [newPage]=await Promise.all([
            this.page.waitForEvent('popup'),
            this.helpBtn.click()
        ]);

        await newPage.waitForLoadState();
        console.log(newPage.url());
        console.log(await newPage.title());
        await this.page.bringToFront();
    }


}