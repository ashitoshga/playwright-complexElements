
import { test, expect } from '../fixtures/userManagementFixture';
// import { UserManagementPage } from '../pages/userManagementPage';
// import { PracticeHomePage } from '../pages/PracticeHomePage';

//Testcase-1: Add Users: Fill out the form above and click "Add User" to create new table rows
//Testcase-2: Update Status: Use the dropdown in the Status column to change user status
//Testcase-3: Delete Users: Click the "Delete" button to remove users from the table
//Testcase-4: Verify User Statistics: Check the default Total Users, Active Users, Inactive Users, and Pending Users 
//Testcase-5: Verify user statistics after adding, updating, and deleting users 

//Negative Testcases:
//Testcase-6: Invalid test data: Try to add a user with invalid data (e.g., missing fields, invalid email format) 
            // and verify that the user is not added to the table with a validation message displayed.
//Testcase-7: Add whitespace in the first name and last name and verify the error message
//Testcase-8: Duplicate email: Try to add a user with the same email as an existing user 
            // and verify that the user is not added to the table with a validation message displayed.
//Testcase-9:Cancel deletion: Click the "Delete" button for a user, but cancel the confirmation dialog, 
            // and verify that the user is not deleted from the table.
//Testcase-10: Reload page: Check the user statistics


test('add a new user', async({ practiceHomePg, userManagementPg })=>{
    await practiceHomePg.openCard('Data Table', /table/);
    await userManagementPg.addNewUser('NotJohn', 'NotDoe', 'NotJohnDoe@abc.com');
    await expect(await userManagementPg.isFirstNamePresent('NotJohn')).toBeVisible();
    await expect(await userManagementPg.isLastNamePresent('NotDoe')).toBeVisible();
    await expect(await userManagementPg.isEmailPresent('NotJohnDoe@abc.com')).toBeVisible();
    await expect(await userManagementPg.getUserStatus('NotJohn')).toHaveValue('Active');
});

test(`Update user's status`, async({ userManagementPg, practiceHomePg })=>{
    await practiceHomePg.openCard('Data Table', /table/);
    await userManagementPg.updateStatusOfUser('John', 'Doe', 'Pending');
    await expect(await userManagementPg.getUserStatus('John')).toHaveValue('Pending');
});

test(`Delete a user`, async({ userManagementPg, practiceHomePg })=>{
    await practiceHomePg.openCard('Data Table', /table/);
    await userManagementPg.deleteUser('John', 'Doe');
    await expect(await userManagementPg.isFirstNamePresent('John')).not.toBeVisible();
    await expect(await userManagementPg.isLastNamePresent('Doe')).not.toBeVisible();
    await expect(await userManagementPg.isEmailPresent('john.doe@testautomationtv.com')).not.toBeVisible();
});

test(`Verify user statistics`, async({ userManagementPg, practiceHomePg })=>{
    await practiceHomePg.openCard('Data Table', /table/);
    await expect(await userManagementPg.getStatCount('Total Users')).toHaveText('3');
    await expect(await userManagementPg.getStatCount('Active Users')).toHaveText('2');
    await expect(await userManagementPg.getStatCount('Inactive Users')).toHaveText('1');
    await expect(await userManagementPg.getStatCount('Pending Users')).toHaveText('0');
});