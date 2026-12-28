import { Page, Locator, expect } from "@playwright/test";

//export type UserStatus = 'Active' | 'Inactive' | 'Pending';
export type UserStatistics = 'Total Users' | 'Active Users' | 'Inactive Users' | 'Pending Users';

export interface User {
    firstName: string;
    lastName: string;
    email: string;
    //status: UserStatus;
};

export class UserManagementPage_Improved {
    private readonly addNewUserForm: Locator;
    private readonly addUserBtn: Locator;
    private readonly userTable: Locator;
    private readonly userStatistics: Locator;
            readonly userRowsLocator: Locator;
            readonly emailLocator: Locator;

    constructor(private readonly page:Page){
        this.emailLocator = this.page.getByRole('textbox', {name:`Enter user's email address`});
        this.addNewUserForm = this.page.getByRole('form', {name:'Add new user form'});
        this.addUserBtn = this.addNewUserForm.getByRole('button', {name:'Add new user to the table'});
        this.userTable = this.page.getByRole('grid', {name:'User management data'});
        this.userStatistics = this.page.getByRole('region', {name:'Table statistics'});
        this.userRowsLocator = this.userTable.getByRole('row').filter({has: this.page.getByRole('gridcell')});
    }

    //Note: Only use sync methods for getting locators, and use async methods for actions and assertions.
    //Note: use name

    async goto() {
        await this.page.goto('https://demo.testautomationtv.com/demo/table');
        //A home page bug fails all table tests==>	Open the table URL directly
    }

    async addNewUser({firstName, lastName, email}: User) {
        await this.addNewUserForm.getByRole('textbox', {name:`Enter user's first name`}).fill(firstName);
        await this.addNewUserForm.getByRole('textbox', {name:`Enter user's last name`}).fill(lastName);
        await this.addNewUserForm.getByRole('textbox', {name:`Enter user's email address`}).fill(email);
        await this.addUserBtn.click();
    }

    async addInvalidUser({firstName, lastName, email}: User) {
        await this.addNewUserForm.getByRole('textbox', {name:`Enter user's first name`}).fill(firstName);
        await this.addNewUserForm.getByRole('textbox', {name:`Enter user's last name`}).fill(lastName);
        await this.addNewUserForm.getByRole('textbox', {name:`Enter user's email address`}).fill(email);
        await this.addUserBtn.click();
    }

    async userRowMethod({firstName, lastName}: User): Promise<Locator>{
        return this.userRowsLocator.filter({has: this.page.getByRole('gridcell', {name:`First name: ${firstName}`, exact: true})})
                            .filter({has: this.page.getByRole('gridcell', {name:`Last name: ${lastName}`, exact: true})});
    }

    async emailCell(email:string): Promise<Locator>{
        return this.userTable.getByRole('gridcell', {name: `Email: ${email}`, exact:true});
    }

    async deleteUser({firstName, lastName}: User, action: 'accept' | 'dismiss' = 'accept') {
        this.page.once('dialog', async dialog=>{
            expect(dialog.message()).toContain(`Are you sure you want to delete ${firstName} ${lastName}?`);
            dialog.message();

            //short form of if-else statement to call dialog.accept() or dialog.dismiss()
            //refer below function
            await dialog[action]();
        })
        await this.userRowsLocator.getByRole('button', {name:`Delete user ${firstName} ${lastName}`}).click();
    }
        
    async deleteUser2({firstName, lastName}: User, action? : 'accept2' | 'dismiss2') {
        this.page.once('dialog', async dialog=>{
            expect(dialog.message()).toContain(`Are you sure you want to delete ${firstName} ${lastName}?`);
            dialog.message();
            const chooseAction = action ?? 'dismiss2';
            //?? is the Nullish Coalescing Operator in TypeScript and JavaScript. 
            // It checks if the value on its left (action) is null or undefined
            // —if it is, it falls back to the value on its right ('accept'); otherwise, it keeps action.
            //Note: You can pass any value to the right side of the ?? operator, 
            //including a variable, a function call, or even another expression.

            if(chooseAction === 'accept2'){
                await dialog.accept();
            }
            // if(action === 'accept'){
            //     await dialog.accept();
            // }
            else{
                await dialog.dismiss();
            }
        })
        await this.userRowsLocator.getByRole('button', {name:`Delete user ${firstName} ${lastName}`}).click();
    }

    statusDropDown({firstName, lastName}: User): Locator{
        return this.userTable.getByRole('combobox', {name:`Update user status for ${firstName} ${lastName}`, exact:true});
    }

    async selectedStatus(user: User): Promise<Locator>{
        return this.statusDropDown(user).locator('option:checked');
    }

    // async updateStatus({firstName, lastName}: User, status: UserStatus) {
    //     this.userRows.getByRole('combobox', {name:`Update user status for ${firstName} ${lastName}`, exact:true})
    //     .selectOption({label:status});
    // }

        async updateStatus(user: User, status: string) {
        this.statusDropDown(user).selectOption({label:status});
    }

    async statCount(statLabel:string): Promise<Locator>{
        return this.userStatistics.locator('.stat-card')
        .filter({has: this.page.locator('.stat-label')
        .getByText(statLabel, { exact: true })})
        .locator('.stat-number');  
    }


};