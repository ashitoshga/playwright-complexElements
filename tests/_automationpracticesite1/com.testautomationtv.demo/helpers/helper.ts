import { expect, Page} from '@playwright/test';

export class HelperClass {
    constructor(private readonly page:Page){};


    //Matching expectedURL - way 1
    async openCard(cardName:string, expectedURLName:string){
        await this.page.goto('https://demo.testautomationtv.com/practice');
        await this.page.locator('.practice-card-title').filter({hasText:cardName}).click();
        await expect(this.page).toHaveURL(new RegExp(expectedURLName));
        // Wrong use of "/expectedURLName/" as this is a regex literal, so it searches for the text “expectedURLName”.
    }

    //Matching expectedURL - way 2
    async openCard2(cardName:string, expectedURLName:RegExp){
        await this.page.goto('https://demo.testautomationtv.com/practice');
        await this.page.locator('.practice-card-title').filter({hasText:cardName}).click();
        await expect(this.page).toHaveURL(expectedURLName);
        //Note: Using RegExp interface as method param to match the expectedURL
    }

    //Matching expectedURL - way 3
    async openCard3(cardName:string, expectedURLName:string | RegExp){
        await this.page.goto('https://demo.testautomationtv.com/practice');
        await this.page.locator('.practice-card-title').filter({hasText:cardName}).click();
        await expect(this.page).toHaveURL(expectedURLName);
        //Note: Using both string and RegExp interface to match the expectedURL
    }

    

    


}