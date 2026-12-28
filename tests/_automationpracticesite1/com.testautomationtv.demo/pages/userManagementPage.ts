import { Page, Locator, expect } from '@playwright/test';

export class UserManagementPage{
    private readonly addNewUserForm: Locator;
    private readonly addUserBtn: Locator;
    //private readonly deleteUserBtn: Locator;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly userTable: Locator;
    private readonly tableRows: Locator;
    private readonly row1: Locator;
    private readonly userTableColumn: Locator;
    //private userName: string;
    private readonly tableStatus: Locator;

     constructor(private readonly page:Page){
        this.addNewUserForm = this.page.getByRole('form', {name:'Add new user form'});
        this.addUserBtn = this.addNewUserForm.getByRole('button', {name:'Add new user to the table'});
        this.firstName = this.addNewUserForm.getByRole('textbox', {name:`Enter user's first name`});
        this.lastName = this.addNewUserForm.getByRole('textbox', {name:`Enter user's last name`});
        this.email = this.addNewUserForm.getByRole('textbox', {name:`Enter user's email address`});
        this.userTable = this.page.getByRole('grid', {name:'User management data'});
        this.tableRows = this.userTable.getByRole('row');
        this.row1 = this.userTable.locator('#user-1');
        this.userTableColumn = this.page.getByRole('gridcell');
        this.tableStatus = this.page.getByRole('region', {name:'Table statistics'});
     }

     async addNewUser(firstName:string, lastName:string, email:string){
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
        await this.addUserBtn.click();
     }

     async deleteUser(firstName:string, lastName:string){
        const deleteUser = this.userTableColumn.filter({has:this.page.getByLabel(`Delete user ${firstName} ${lastName}`)});
        this.page.once('dialog', async dialog=>{
            expect(dialog.message()).toContain(`Are you sure you want to delete ${firstName} ${lastName}?`);
            await dialog.accept();
        });
        await deleteUser.getByRole('button', {name:`Delete user ${firstName} ${lastName}`}).click();
     }

     async getStatCount(statLabel:string): Promise<Locator>{
         //return this.tableStatus.locator('.stat-card').filter({hasText: statLabel}).locator('.stat-number');    
         //strict mode violation due to Filter by the exact .stat-label text using has: this.page.locator('.stat-label', { hasText: /^Active Users$/ }) 
         // (or getByText(statLabel, { exact: true })), 
         // because hasText: 'Active Users' does a case-insensitive substring match and matches "In**active Users**" too.
         //changed to use getByText() with exact: true to avoid strict mode violation

         return this.tableStatus.locator('.stat-card').filter({has: this.page.locator('.stat-label').getByText(statLabel, { exact: true })}).locator('.stat-number');   
     }

     async updateStatusOfUser(firstName:string, lastName:string, status:string){
         const statusDropDown = this.page.getByRole('combobox', {name:`Update user status for ${firstName} ${lastName}`});
         await statusDropDown.selectOption(status);
         await expect(statusDropDown).toHaveValue(status);
     }

     async isFirstNamePresent(firstName:string): Promise<Locator>{
        const firstNameCell = this.userTable.getByRole('gridcell', {name: `First name: ${firstName}`});
        return firstNameCell;
     }   

     async isLastNamePresent(lastName:string): Promise<Locator>{
        const lastNameCell = this.userTable.getByRole('gridcell', {name: `Last name: ${lastName}`});
        return lastNameCell;
     }   

      async isEmailPresent(email:string): Promise<Locator>{
        const emailCell = this.userTable.getByRole('gridcell', {name: `Email: ${email}`});
        return emailCell;
     }  

      async getUserStatus(userName:string): Promise<Locator>{
        const statusCell = this.userTable.getByRole('combobox', {name:`Update user status for ${userName}`});  //Using aria-label to locate the dropdown
        return statusCell;       
        //Use .toHaveValue() in the test script to verify the selected value of the dropdown
     }  


     //Not used methods:
      async getUserStatistics(totalUsers:number, activeUsers:number, inactiveUsers:number): Promise<number[]>{
         const totalUsersCount = await this.page.locator('#total-users').textContent();
         const activeUsersCount = await this.page.locator('#active-users').textContent();
         const inactiveUsersCount = await this.page.locator('#inactive-users').textContent();
         //parseInt() can be used instead of Number() to convert string to number
         return [Number(totalUsersCount), Number(activeUsersCount), Number(inactiveUsersCount)];
     }

     async isUserTableVisible(): Promise<boolean>{
        return this.userTable.isVisible();
     }   

     async isAddNewUserFormVisible(): Promise<boolean>{
        return this.addNewUserForm.isVisible();
     }

     async isAddUserBtnVisible(): Promise<boolean>{
        return this.addUserBtn.isVisible();
     }
     
     async isFirstNameFieldVisible(): Promise<boolean>{
        return this.firstName.isVisible();
     }

     async isLastNameFieldVisible(): Promise<boolean>{   
         return this.lastName.isVisible();
     }
      
     async isEmailFieldVisible(): Promise<boolean>{
         return this.email.isVisible();
     }

     async isTableRowVisible(rowNumber:number): Promise<boolean>{
        const row = this.userTable.locator(`#user-${rowNumber}`);
        return row.isVisible();
     }

      async getUserTableRowCount(): Promise<number>{
        return this.tableRows.count();
     }

     async getUserTableColumnCount(): Promise<number>{
        return this.userTableColumn.count();
     }

     async getUserRow(user:string): Promise<Locator>{
         return this.userTable.getByRole('row', {name: `User record for ${user}`});
     };

      async getUserStatusCount(status:string): Promise<number>{
         const statusCount = await this.tableStatus.locator('#total-users').innerText();   
         return Number(statusCount);
     }

   }