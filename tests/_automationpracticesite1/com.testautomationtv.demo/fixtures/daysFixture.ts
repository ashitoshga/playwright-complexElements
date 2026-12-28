//import{ Page, Locator, test, expect} from '@playwright/test'
import{ test as base } from '@playwright/test';
import { DragDropPage } from '../pages/dragDropPage';
import { PracticeHomePage } from '../pages/PracticeHomePage';

type Fixtures = {
    dragDropPg : DragDropPage;
    practiceHomePg : PracticeHomePage;
};

export const test = base.extend<Fixtures>({dragDropPg : async({ page }, use) =>{
        //creates a page obj for DragDropPage then hands the page object to the test script using "use"
        await use(new DragDropPage(page));
    },

    practiceHomePg: async({ page }, use)=>{
        await use(new PracticeHomePage(page));
    }
});

export { expect } from '@playwright/test';