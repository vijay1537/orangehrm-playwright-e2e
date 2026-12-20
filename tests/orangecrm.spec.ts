import { test, expect } from '../fixtures/fixtures';

test.describe('orange crm automation', () => {
    // Override global storageState so these tests start logged out
    test.use({ storageState: { cookies: [], origins: [] } });

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.goto();
    });

    const loginData = [
        { case: 'success flow', userName: 'Admin', password: 'admin123', message: 'Dashboard' },
        { case: 'invalid creds', userName: 'demo', password: 'demo', message: 'Invalid credentials' },
        { case: 'username is empty', userName: '', password: 'admin123', message: 'Required' },
        { case: 'password is empty', userName: 'admin', password: '', message: 'Required' }
    ];

    for (const data of loginData) {
        test(`login validation: ${data.case}`, async ({ loginPage, header }) => {
            await loginPage.login(data.userName, data.password);
            switch (data.case) {
                case "success flow":
                    await expect(header.moduleHeaderText).toBeVisible();
                    break;
                case "invalid creds":
                    await expect(header.moduleHeaderText).not.toBeVisible();
                    await expect(loginPage.invalidLoginError).toBeVisible();
                    break;
                case "username is empty":
                    await expect(header.moduleHeaderText).not.toBeVisible();
                    await expect(loginPage.userNameEmptyError).toBeVisible();
                    break;
                case "password is empty":
                    await expect(header.moduleHeaderText).not.toBeVisible();
                    await expect(loginPage.passwordEmptyError).toBeVisible();
                    break;
                default:
                    throw new Error(`unknown login case ${data.case}`);
            }
        });
        
    }
});

test.describe('search user in pim page',()=>{

    test.beforeEach(async({page,header})=>{
        await page.goto('/');
        await expect(header.moduleHeaderText).toBeVisible();
    });
    
    test('search after user creation in Pim Page', async ({ request, pimPage, header }) => {
        const date=Date.now();
        const userName = `${date}@exe.com`;
        const empid=date.toString().slice(-9);
        await pimPage.openPimTab();
        await expect(header.moduleHeaderText).toHaveText('PIM');
        await pimPage.searchUser(userName, empid);
        await expect(pimPage.dataVerifier(userName)).not.toBeVisible();
        await expect(pimPage.noRecordsFound).toBeVisible();
        const response=await request.post('https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees', {data: {firstName:userName,middleName:"",lastName:"sds",empPicture:null,employeeId:empid}});
        const responseCode=response.status();
        expect(responseCode).toBe(200);
        await expect(header.moduleHeaderText).toHaveText('PIM');
        await pimPage.searchUser(userName, empid);
        await expect(pimPage.dataVerifier(userName)).toBeVisible();
        await expect(pimPage.noRecordsFound).not.toBeVisible();
    });


});

test.describe('help page opening related',()=>{
    test.beforeEach(async({page,header})=>{
        await page.goto('/');
        await expect(header.moduleHeaderText).toBeVisible();
    });

    test('help page opening verification', async({dashboardPage, header})=>{
        await dashboardPage.helpPageOpening();
        await expect(header.moduleHeaderText).toBeVisible();
    });

});

test.describe('user addition or edit related', () => {
    // Starts already authenticated via playwright/.auth/user.json
    test.describe.configure({ mode: 'serial' }); 
    let employeeId: string;
    const user = `user${Date.now()}@test.com`;

    test.beforeEach(async ({ page, header }) => {
        await page.goto('/');
        await expect(header.moduleHeaderText).toBeVisible();
    });

    test('add user in pim page', async ({ page, pimPage, header, addUserPage,spinner }) => {
        await pimPage.openPimTab();
        await expect(header.moduleHeaderText).toHaveText('PIM');
        await addUserPage.openAddUserPage();
        await expect(addUserPage.addEmployeeHeader).toBeVisible();
        await spinner.waitToHide();

        const empId = Date.now().toString().slice(-9);
        await addUserPage.addUserDetails(user, 'k', 'user', empId, user, 'admin123');
        await expect(addUserPage.successMessage).toBeVisible({timeout:15000});
        await spinner.waitToHide();
        await expect(addUserPage.personalDetailsHeading).toBeVisible();
        await page.waitForURL(/viewPersonalDetails/);
        employeeId=page.url().split('/').pop()!;
    });

    test('add user personal details', async({addUserPage,page, spinner})=>{
        await page.goto(`/web/index.php/pim/viewPersonalDetails/empNumber/${employeeId}`);
        await expect(addUserPage.personalDetailsHeading).toBeVisible();
        await spinner.waitToHide();
        await expect(addUserPage.empIdInput).toBeVisible();
        const randomNumber = Date.now().toString().slice(-9);
        await addUserPage.addPersonalDetails(randomNumber, randomNumber, '2029-04-04', 'Indian', 'Married', '2000-10-10', 'Male', 'A+');
        await expect(addUserPage.updatedMessage).toBeVisible();
        await spinner.waitToHide();
        await expect(addUserPage.personalDetailsHeading).toBeVisible();
    });

    test('add user contact details', async({page, addUserPage,spinner})=>{
        await page.goto(`/web/index.php/pim/contactDetails/empNumber/${employeeId}`);
        await expect(addUserPage.contactDetailsHeader).toBeVisible();
        await spinner.waitToHide();
        await expect(addUserPage.street1Input).toBeVisible();
        await addUserPage.addContactDetails('street1', 'street2', 'city', 'state', '628781', 'India', '9876543210', '9876543210', '8976543210', user, 'o'+user);
        await expect(addUserPage.updatedMessage).toBeVisible();
        await spinner.waitToHide();
        await expect(addUserPage.contactDetailsHeader).toBeVisible();
    });

    test('add emergency contact details', async({page, addUserPage, spinner})=>{
        await page.goto(`/web/index.php/pim/viewEmergencyContacts/empNumber/${employeeId}`);
        await expect(addUserPage.emergencyContactsHeader).toBeVisible();
        await spinner.waitToHide();
        await addUserPage.openEmergencyContactAddPage();
        await expect(addUserPage.saveEmergencyContactHeader).toBeVisible();
        await addUserPage.addEmergencyContacts('name', 'relationShip', '123456789', '123456789', '123456789');
        await expect(addUserPage.emergencyContactsHeader).toBeVisible();
        await spinner.waitToHide();
        await expect(addUserPage.saveEmergencyContactHeader).not.toBeVisible();
    });
});
