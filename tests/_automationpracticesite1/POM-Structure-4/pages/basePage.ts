//a base class that all pages(homepage, checkout) extend

import{Page, Locator} from '@playwright/test'

export abstract class BasePage {
    protected page : Page;

constructor (page: Page)
{
    this.page = page;
}

//common elements across all pages
abstract get url(): string;

get header() : Locator
{
    return this.page.getByRole('banner');
}
get footer(): Locator
{
    return this.page.getByRole('contentinfo')
}
async goto() 
{
    await this.page.goto(this.url); 
}

//common actions
async waitForPgLoad_NetworkIdle()
{
    await this.page.waitForLoadState('networkidle');
}


}