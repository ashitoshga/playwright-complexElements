import{ Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';
import { ModalPage } from './components/Modal';

export class DashboardPage extends BasePage {

    constructor(page: Page)
    {
        super(page);    // <- runs BasePage's constructor first
        
        //Constructors for derived classes must contain a 'super' call
        //A class with an explicit constructor must call super(...) itself,
        // and must do it before the first use of this
        
    }

    get url(): string
    {
        return '/dashboard';
    }

    //Locators
    get welcomeMsg(): Locator
    {
        return this.page.getByRole('heading', {name: '/Welcome/'});
    }
    get userMenu(): Locator
    {
        return this.page.getByRole('button', {name: 'User Menu'});
    }
    get logOutBtn(): Locator
    {
        return this.page.getByRole('button', {name: 'Logout'});
    }
        get deleteBtn(): Locator
    {
        return this.page.getByRole('button', {name: 'Delete'});
    }
    get settingsLink(): Locator
    {
        return this.page.getByRole('button', {name: 'Open Menu'});
    }

    //User actions
    async navigateToSettings()
    {
        this.settingsLink.click();
    }
    async logOut()
    {
        this.userMenu.click();
        this.logOutBtn.click();
    }
    async openDeleteModal()
    {
        await this.deleteBtn.click();
        return new ModalPage(this.page);
    }
}