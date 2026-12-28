import { test, expect } from '../fixtures/userManagementFixture_improved'
import { User, UserManagementPage_Improved } from '../pages/userManagementPage_Improved'    
//importing interface(User) and class(UserManagementPage)

test.describe.serial('12 tests', ()=>{
const ashaUser: User = {firstName:'Asha', lastName:'Rao', email:'ashaRao@email.com'};

test('add a user-1', async({ usermangtimprovedFixture })=>{
    await usermangtimprovedFixture.addNewUser(ashaUser);
    await expect(usermangtimprovedFixture.userRowsLocator).toHaveCount(4);
    await expect(await usermangtimprovedFixture.userRowMethod(ashaUser)).toBeVisible();
    await expect(await usermangtimprovedFixture.emailCell(ashaUser.email)).toBeVisible();
    await expect(await usermangtimprovedFixture.selectedStatus((ashaUser))).toHaveText('Active');
    await expectedStatistics(usermangtimprovedFixture, 4, 3, 1, 0);
}); 

test('add a user-2', async({ usermangtimprovedFixture: addUser })=>{
    await addUser.addNewUser({firstName:'NewJohn', lastName:'NewDow', email:'NewJohnDoe@email.com'});
    await expect(await addUser.emailCell('NewJohnDoe@email.com')).toBeVisible();
    await expect(await addUser.selectedStatus({firstName:'NewJohn', lastName:'NewDow', email:'NewJohnDoe@email.com'})).toHaveText('Active');
}); 

async function expectedStatistics(table: UserManagementPage_Improved, totalUsersCount: number, activeUsers: number, inactiveUsers: number, pendingUsers: number){
    await expect(await table.statCount('Total Users')).toHaveText(String (totalUsersCount));
    await expect(await table.statCount('Active Users')).toHaveText(String (activeUsers));
    await expect(await table.statCount('Inactive Users')).toHaveText(String (inactiveUsers));
    await expect(await table.statCount('Pending Users')).toHaveText(String (pendingUsers));
};

const johnUser: User = {firstName:'John', lastName:'Doe', email:'john.doe@testautomationtv.com'};
const janeUser: User = {firstName:'Jane', lastName:'Smith', email:'jane.smith@testautomationtv.com'};
const bobUser: User =  {firstName:'Bob', lastName:'Johnson', email:'bob.johnson@testautomationtv.com'};
const defaultUsers = [johnUser, janeUser, bobUser];

test('verify default user statistics', async({ usermangtimprovedFixture: table})=>{
    await expect(table.userRowsLocator).toHaveCount(3);
    for(const item of defaultUsers){
        await expect(await table.userRowMethod(item)).toBeVisible();
        await expect(await table.emailCell(item.email)).toBeVisible();
    };
    await expectedStatistics(table, 3, 2, 1, 0);
});

// const updateUser:{ user: User; updateStatus: string; allUserStatisticsAfterUpdate: Stats} [] = [
//     { user: johnUser, updateStatus: 'Inactive', allUserStatisticsAfterUpdate: { totalUsers: 3, activeUsers: 1, inactiveUsers: 2, pendingUsers: 0} },
//     { user: bobUser, updateStatus: 'Pending', allUserStatisticsAfterUpdate: { totalUsers: 3, activeUsers: 1, inactiveUsers: 2, pendingUsers: 0} },
// ];

const updateUser:{ user: User; updateStatus: string; allUserStatisticsAfterUpdate: [number, number, number, number]}[] = [
    { user: johnUser, updateStatus: 'Inactive', allUserStatisticsAfterUpdate:[3, 1, 2, 0]},
    { user: bobUser, updateStatus: 'Pending', allUserStatisticsAfterUpdate:[3, 2, 0, 1]},
];

for(const item of updateUser){
test(`changes ${item.user} update status to  ${item.updateStatus}`, async({ usermangtimprovedFixture })=>{
        await usermangtimprovedFixture.updateStatus(item.user, item.updateStatus);
        await expect(await usermangtimprovedFixture.selectedStatus(item.user)).toHaveText(item.updateStatus);
        await expectedStatistics(usermangtimprovedFixture, ...item.allUserStatisticsAfterUpdate);
        //...item.allUserStatisticsAfterUpdate the spread operator unpacks the array into 3,1,2,0 for the first loop
        //Alternative way to avoid the spread operator is to use the object instead of an array, written below:
    });
};

// type Stats = { total: number; active: number; inactive: number; pending: number };

// async function expectedStatistics(table: UserManagementPage_Improved, s: Stats) {
//     await expect(table.statCount('Total Users')).toHaveText(String(s.total));
//     await expect(table.statCount('Active Users')).toHaveText(String(s.active));
//     await expect(table.statCount('Inactive Users')).toHaveText(String(s.inactive));
//     await expect(table.statCount('Pending Users')).toHaveText(String(s.pending));
// }

// const updateUser: { user: User; updateStatus: UserStatus; stats: Stats }[] = [
//     { user: johnUser, updateStatus: 'Inactive', stats: { total: 3, active: 1, inactive: 2, pending: 0 } },
//     { user: bobUser,  updateStatus: 'Pending',  stats: { total: 3, active: 2, inactive: 0, pending: 1 } },
// ];

// // in the test
// await expectedStatistics(usermangtimprovedFixture, item.stats);

test('deletes a user after confirmation', async({ usermangtimprovedFixture: t  })=>{
    const message = await t.deleteUser(johnUser, 'accept');
    await expect(t.userRowsLocator).toHaveCount(2);
    await expect(await t.userRowMethod(johnUser)).toHaveCount(0);
});

test('keeps the user when deletion is cancelled', async({ usermangtimprovedFixture })=>{
    await usermangtimprovedFixture.deleteUser(johnUser, 'dismiss');
    await expect(usermangtimprovedFixture.userRowsLocator).toHaveCount(3);
    await expectedStatistics(usermangtimprovedFixture, 3, 2, 1, 0);
});

test('delete all default users', async({ usermangtimprovedFixture })=>{
    await usermangtimprovedFixture.deleteUser(johnUser);
     await usermangtimprovedFixture.deleteUser(janeUser, 'accept');
      await usermangtimprovedFixture.deleteUser(bobUser);
    await expect(usermangtimprovedFixture.userRowsLocator).toHaveCount(0);
    await expectedStatistics(usermangtimprovedFixture, 0, 0, 0, 0);
});

const invalidCases = [
    { errorMsg: 'first name is empty', user: { ...ashaUser, firstName: '' }},
    { errorMsg: 'last name is empty', user: { ...ashaUser, lastName: '' }},
    { errorMsg: 'email is empty', user: { ...ashaUser, email: '' }},
    { errorMsg: 'email has no @', user: { ...ashaUser, email: 'a.com' }},
];

for(const { errorMsg, user } of invalidCases){
test(`does not add a user when ${errorMsg}`, async ({ usermangtimprovedFixture }) => { 
    await usermangtimprovedFixture.addNewUser(user);
    await expect(usermangtimprovedFixture.userRowsLocator).toHaveCount(3);
    await expectedStatistics(usermangtimprovedFixture, 3, 2, 1, 0);
});
};

test.only('check email', async({ usermangtimprovedFixture, page })=>{
    await usermangtimprovedFixture.addNewUser({...ashaUser, email:'d'});
    await expect(usermangtimprovedFixture.emailLocator).toHaveJSProperty('validationMessage',`Please include an '@' in the email address. 'd' is missing an '@'.`);
    await expect(usermangtimprovedFixture.emailLocator).toHaveJSProperty('validity.typeMismatch', true);
    await expect(usermangtimprovedFixture.emailLocator).toHaveJSProperty('validity', expect.objectContaining({ typeMismatch: true }));
})

test('restores default data on reload', async({ usermangtimprovedFixture, page })=>{
    await usermangtimprovedFixture.addNewUser(ashaUser);
    await expect(usermangtimprovedFixture.userRowsLocator).toHaveCount(4);
    await page.reload();
    await expect(usermangtimprovedFixture.userRowsLocator).toHaveCount(3);
    await expectedStatistics(usermangtimprovedFixture, 3, 2, 1, 0);
});

});