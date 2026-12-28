import { test as base } from '@playwright/test'
import { UserManagementPage_Improved } from '../pages/userManagementPage_Improved'
//import { UserManagementPage } from '../pages/userManagementPage';

//use the this to pass more than one
//then Add each fixture as another property in the type, and implement each one inside extend. base.extend<...>
// type Fixtures = {
//     userManagementPg : UserManagementPage_Improved;
// }

// export const test = base.extend<Fixtures>({userManagementPg: async({page}, use)=>{
//     await use(new UserManagementPage_Improved(page));},
// });

//To pass only one parameter, use this short method
export const test = base.extend<{usermangtimprovedFixture: UserManagementPage_Improved}>({usermangtimprovedFixture: async({page}, use)=>{
        //await use(new UserManagementPage_Improved(page));
        const table = new UserManagementPage_Improved(page)
        await table.goto();
        await use(table);
        },
})

export { expect } from '@playwright/test'