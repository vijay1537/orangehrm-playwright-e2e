import {Page, Locator} from '@playwright/test';
import { BasePage } from './BasePage';

export class PimPage extends BasePage{
    readonly employeeNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly pimModuleTab: Locator;
    readonly searchBtn: Locator;
    readonly resetBtn: Locator;
    readonly noRecordsFound: Locator;


    constructor(page: Page){
        super(page);      
        this.employeeNameInput=page.locator('.oxd-input-group').filter({hasText:'Employee Name'}).locator('input');
        this.employeeIdInput=page.locator('.oxd-input-group').filter({hasText:'Employee Id'}).locator('input');
        this.pimModuleTab=page.getByRole('link',{name:'PIM'});
        this.searchBtn=page.getByRole('button',{name:'Search'});
        this.resetBtn=page.getByRole('button',{name:'Reset'});
        this.noRecordsFound=page.locator('.orangehrm-horizontal-padding').getByText('No Records Found');

    }

    dataVerifier(data: string): Locator{
        return this.page.locator('.oxd-table-row--with-border').filter({ has: this.page.getByText(data, { exact: true }) });
    }

    async searchUser(empName: string, empid: string){
        await this.employeeNameInput.fill(empName);
        await this.employeeIdInput.fill(empid);
        await this.searchBtn.click();
    }

    async openPimTab(){
        await this.pimModuleTab.click();
    }
}