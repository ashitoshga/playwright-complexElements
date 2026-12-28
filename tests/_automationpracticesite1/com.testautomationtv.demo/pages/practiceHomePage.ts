import{ Page, Locator, expect } from '@playwright/test';
import { CARDS } from '../test-data-download/days';   

export class PracticeHomePage{

    private readonly cardTitleEle: Locator;

    constructor(private readonly page:Page){
        this.cardTitleEle = this.page.locator('.practice-card-title');
    }

    async openCard(cardTitle: string, expectedURL: RegExp){
        await this.page.goto('https://demo.testautomationtv.com/practice');
        await this.cardTitleEle.filter({hasText:cardTitle}).click(); 
        await expect(this.page).toHaveURL(expectedURL);
    }

}