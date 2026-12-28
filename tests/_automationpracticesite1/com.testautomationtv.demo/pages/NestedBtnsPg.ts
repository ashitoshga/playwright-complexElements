import { expect, Page, Locator} from '@playwright/test';

export class NestedPages {
    constructor(private readonly page:Page){};

    //"function" and "const" keyword is not reqd inside a class

    //async method with no return type
    async openCard(){
        await this.page.goto('https://demo.testautomationtv.com/practice');
        // const practiceCard = (cardName:string, page:Page)=> page.locator('.practice-card-title').filter({hasText:cardName});
        // const nestBtnsCard = practiceCard('Nested buttons', this.page);
        // //open the card
        // await nestBtnsCard.click();
        await this.page.locator('.practice-card-title').filter({hasText:'Nested buttons'}).click();
        await expect(this.page).toHaveURL(/confusing/);
    }

    //sync method with return type as a Locator
    section(label:string):Locator {
        return this.page.getByLabel(label);     //returning a locator hence the type is defined as Locator
    }

    //async method with no return type
    async clickHelloBtn(label:string):Promise<void> {
        await this.section(label).getByRole('button', {name:'Hello world'}).click();
    }
    alertMsgVerify(label:string):Locator {
        return this.section(label).getByRole('alert');
    }
}