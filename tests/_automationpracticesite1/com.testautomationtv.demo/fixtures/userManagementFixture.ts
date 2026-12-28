import { test as base } from '@playwright/test';
import { UserManagementPage } from '../pages/userManagementPage';
import { PracticeHomePage } from '../pages/PracticeHomePage';


type Fixtures = {
    userManagementPg : UserManagementPage;
    practiceHomePg : PracticeHomePage;
};

export const test = base.extend<Fixtures>({userManagementPg: async({page}, use)=>{
    await use(new UserManagementPage(page));
    },
    
    practiceHomePg: async( { page }, use)=>{
    await use(new PracticeHomePage(page) );    
    }
});

export { expect } from '@playwright/test';