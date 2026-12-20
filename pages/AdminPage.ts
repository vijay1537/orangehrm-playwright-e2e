import {Page, Locator} from '@playwright/test';

export class AdminPage{
    readonly page;
    readonly adminModule: Locator;
    readonly addBtn: Locator;
    readonly addRoleHeader: Locator;

    constructor(page: Page){
        this.page= page;
        this.adminModule=page.getByRole('link',{name:'admin', exact:true});
        this.addBtn=page.getByRole('button', {name:'Add'});
        this.addRoleHeader=page.getByRole('heading',{name:'Add User'});
        
    }

    async openAdminTab(){
        await this.adminModule.click();
    }
}