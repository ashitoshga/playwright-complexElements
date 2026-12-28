//For reusable UI components (modals, headers, sidebars), create component classes
//example--> Use it in the Dashboard page

import{ Page, Locator} from '@playwright/test';

export class ModalPage {

    //private page: Page;
    private container: Locator;

    constructor( private page: Page)
    {
        //this.page = Page;
        this.container = page.getByRole('dialog');
    }

    getTitle(): Locator
    {
        return this.container.getByRole('heading');
    }
    get closeBtn(): Locator
    {
        return this.container.getByRole('button', {name: 'Close'});
    }
        get cancelBtn(): Locator
    {
        return this.container.getByRole('button', {name: 'Cancel'});
    }
        get confirmBtn(): Locator
    {
        return this.container.getByRole('button', {name: 'Confirm'});
    }
 
    //User Actions
    async closeAction()
    {
        await this.closeBtn.click();
    }
    async confirmAction()
    {
        await this.confirmBtn.click();
    }
}