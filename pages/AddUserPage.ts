import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AddUserPage extends BasePage {
    readonly addBtn: Locator;
    readonly addEmployeeHeader: Locator;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly empIdInput: Locator;
    readonly createLoginDetailsCheckbox: Locator;
    readonly userNameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly saveBtn: Locator;
    readonly personalDetailsHeading: Locator;
    readonly otheridInput: Locator;
    readonly driverLicenseNumberInput: Locator;
    readonly licenseExpiryDateInput: Locator;
    readonly dateOfBirthInput: Locator;
    readonly successMessage: Locator;

    readonly contactDetailsLink: Locator;
    readonly contactDetailsHeader: Locator;
    readonly street1Input: Locator;
    readonly street2Input: Locator;
    readonly cityInput: Locator;
    readonly stateOrProvinceInput: Locator;
    readonly zipOrPostalCodeInput: Locator;
    readonly homeInput: Locator;
    readonly mobilePersonalInput: Locator;
    readonly workInput: Locator;
    readonly workEmailInput: Locator;
    readonly otherEmailInput: Locator;

    readonly emergencyContactsHeader: Locator;
    readonly emergencyContactLink: Locator;
    readonly nameInput: Locator;
    readonly relationshipInput: Locator;
    readonly homeTelephoneInput: Locator;
    readonly workTelephoneInput: Locator;
    readonly mobileEmergencyInput: Locator;
    readonly saveEmergencyContactHeader: Locator;
    readonly updatedMessage: Locator;


    constructor (page: Page) {
        super(page);
        this.addBtn = page.getByRole('button', { name: 'Add' });
        this.addEmployeeHeader = page.getByRole('heading', { name: 'Add Employee' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.middleNameInput = page.getByPlaceholder('Middle Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.empIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
        this.createLoginDetailsCheckbox = page.locator('.oxd-switch-input');
        this.userNameInput = page.locator('.oxd-input-group').filter({ hasText: 'Username' }).locator('input');
        this.passwordInput = page.locator('.oxd-input-group').filter({ hasText: /^Password$/ }).locator('input');
        this.confirmPasswordInput = page.locator('.oxd-input-group').filter({ hasText: 'Confirm Password' }).locator('input');
        this.saveBtn = page.getByRole('button', { name: 'Save' });
        this.successMessage = page.getByText('SuccessSuccessfully Saved');
        this.updatedMessage = page.getByText('SuccessSuccessfully Updated');

        this.personalDetailsHeading = page.getByRole('heading', { name: 'Personal Details' });
        this.otheridInput = page.locator('.oxd-input-group').filter({ hasText: 'Other Id' }).locator('input');
        this.driverLicenseNumberInput = page.locator('.oxd-input-group').filter({ hasText: "Driver's License Number" }).locator('input');
        this.licenseExpiryDateInput = page.locator('.oxd-input-group').filter({ hasText: 'License Expiry Date' }).locator('input');
        this.dateOfBirthInput = page.locator('.oxd-input-group').filter({ hasText: 'Date of Birth' }).locator('input');

        //contact-details
        this.contactDetailsHeader=page.getByRole('heading', { name: 'Contact Details' });
        this.contactDetailsLink=page.getByRole('link', { name: 'Contact Details' });
        this.street1Input=page.locator('.oxd-input-group').filter({ hasText: 'Street 1' }).locator('input');
        this.street2Input=page.locator('.oxd-input-group').filter({ hasText: 'Street 2' }).locator('input');
        this.cityInput=page.locator('.oxd-input-group').filter({ hasText: 'City' }).locator('input');
        this.stateOrProvinceInput=page.locator('.oxd-input-group').filter({ hasText: 'State/Province' }).locator('input');
        this.zipOrPostalCodeInput=page.locator('.oxd-input-group').filter({ hasText: 'Zip/Postal Code' }).locator('input');
        this.homeInput=page.locator('.oxd-input-group').filter({ hasText: 'Home' }).locator('input');
        this.mobilePersonalInput=page.locator('.oxd-input-group').filter({ hasText: 'Mobile' }).locator('input');
        this.workInput=page.locator('.oxd-input-group').filter({ hasText: /^Work$/ }).locator('input');
        this.workEmailInput=page.locator('.oxd-input-group').filter({ hasText: 'Work Email' }).locator('input');
        this.otherEmailInput=page.locator('.oxd-input-group').filter({ hasText: 'Other Email' }).locator('input');

        this.emergencyContactLink=page.getByRole('link', { name: 'Emergency Contacts' ,exact: true});
        this.saveEmergencyContactHeader=page.getByRole('heading', { name: 'Save Emergency Contact' });
        this.emergencyContactsHeader=page.getByRole('heading', { name: 'Assigned Emergency Contacts',exact: true });
        this.nameInput=page.locator('.oxd-input-group').filter({ hasText: /^Name$/}).locator('input');
        this.relationshipInput=page.locator('.oxd-input-group').filter({ hasText: 'Relationship' }).locator('input');
        this.homeTelephoneInput=page.locator('.oxd-input-group').filter({ hasText: 'Home Telephone' }).locator('input');
        this.workTelephoneInput=page.locator('.oxd-input-group').filter({ hasText: 'Work Telephone' }).locator('input');
        this.mobileEmergencyInput=page.locator('.oxd-input-group').filter({ hasText: 'Mobile' }).locator('input');



    }

    async openAddUserPage() {
        await this.addBtn.click();
    }

    async addUserDetails(firstName: string, middleName: string, lastName: string, empid: string, userName: string, password: string) {
        await this.firstNameInput.fill(firstName);
        await this.middleNameInput.fill(middleName);
        await this.lastNameInput.fill(lastName);
        await this.empIdInput.fill(empid);
        await this.createLoginDetailsCheckbox.click();
        await this.userNameInput.fill(userName);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        await this.saveBtn.click();

    }
    async addPersonalDetails(otherId: string, driverLicenseNumber: string, licenseExpiryDate: string, nationality: string, marital: string, dob: string, gender: string, bloodType: string) {
        await this.otheridInput.fill(otherId);
        await this.driverLicenseNumberInput.fill(driverLicenseNumber);
        await this.licenseExpiryDateInput.fill(licenseExpiryDate);
        await this.selectOption('Nationality', nationality);
        await this.selectOption('Marital Status', marital);
        await this.dateOfBirthInput.fill(dob);
        await this.page.getByText(gender, { exact: true }).click();
        await this.saveBtn.nth(0).click();
        await this.selectOption('Blood Type', bloodType);
        await this.saveBtn.nth(1).click();

    }

    async openContactDetails(){
        await this.contactDetailsLink.click();

    }

    async addContactDetails(street1 : string, street2 : string, city : string,state : string, zipcode : string, country : string, home : string, mobile : string, work : string, workEmail : string, otherEmail : string) {
        await this.street1Input.fill(street1);
        await this.street2Input.fill(street2);
        await this.cityInput.fill(city);
        await this.stateOrProvinceInput.fill(state);
        await this.zipOrPostalCodeInput.fill(zipcode);
        await this.selectOption('Country', country);
        await this.homeInput.fill(home);
        await this.mobilePersonalInput.fill(mobile);
        await this.workInput.fill(work);
        await this.workEmailInput.fill(workEmail);
        await this.otherEmailInput.fill(otherEmail);
        await this.saveBtn.click();
        
    }

    async openEmergencyContactTab(){
        await this.emergencyContactLink.click();

    }

    async openEmergencyContactAddPage(){
        await this.addBtn.first().click();

    }

    async addEmergencyContacts(name: string, relationShip: string, homeTelephone: string, workTelephone: string, mobile:string)
    {
        await this.nameInput.fill(name);
        await this.relationshipInput.fill(relationShip);
        await this.homeTelephoneInput.fill(homeTelephone);
        await this.mobileEmergencyInput.fill(mobile);
        await this.workTelephoneInput.fill(workTelephone);
        await this.saveBtn.click();

    }
}
