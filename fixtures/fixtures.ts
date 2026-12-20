import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';
import { AdminPage } from '../pages/AdminPage';
import { DashboardPage } from '../pages/DashboardPage';
import { Header } from '../pages/Header';
import { AddUserPage } from '../pages/AddUserPage';
import { Spinner } from '../pages/Spinner';

type myFixtures={
    loginPage: LoginPage;
    pimPage: PimPage;
    adminPage: AdminPage;
    dashboardPage: DashboardPage;
    header: Header;
    addUserPage: AddUserPage;
    spinner: Spinner;
};


export const test=base.extend<myFixtures>({
    
    loginPage:async({page},use)=>{
        await use(new LoginPage(page));
    },
    pimPage: async({page}, use)=>{
        await use(new PimPage(page));
    },
    adminPage: async({page}, use)=>{
        await use(new AdminPage(page));
    },
    dashboardPage: async({page}, use)=>{
        await use(new DashboardPage(page));
    },
    header: async({page},use)=>{
        await use(new Header(page));
    },
    addUserPage: async({page},use)=>{
        await use(new AddUserPage(page));
    },
    spinner: async({page},use)=>{
        await use(new Spinner(page));
    },
});

export { expect } from '@playwright/test';