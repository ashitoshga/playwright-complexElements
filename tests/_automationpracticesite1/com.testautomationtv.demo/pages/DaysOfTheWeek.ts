import { expect, Page, Locator } from '@playwright/test';

export class DragAndDrop{
    
    private readonly dragSource: Locator;
    private readonly dropTarget: Locator;
    private readonly availableCountEle: Locator;
    private readonly selectedCountEle: Locator;
    private readonly resetAllDaysBtn: Locator;

    constructor(private readonly page: Page){
        this.dragSource = this.page.getByRole('list', {name:'Available days list'});
        this.dropTarget = this.page.getByRole('list', {name:'Selected days list'});
        this.availableCountEle = this.page.locator('[data-testid="available-count"]');
        this.selectedCountEle = this.page.locator('[data-testid="selected-count"]');
        this.resetAllDaysBtn = this.page.getByRole('button', {name:'Reset All Days'});
    }
    async dragAndDropItem(dragItemName:string){

        await this.dragSource.getByRole('listitem').filter({hasText:dragItemName}).dragTo(this.dropTarget);
        expect(this.availableCountMethod()).toBe(6);
        expect(this.selectedCountMethod()).toBe(1);
    }
    
    async availableCountMethod():Promise<Number>{
        return await this.availableCountEle.count();
    }
    
    async selectedCountMethod():Promise<Number>{
        return await this.selectedCountEle.count();
    }

    async resetAllDaysMethod(){
        await this.resetAllDaysBtn.click();
        expect(await this.availableCountMethod()).toBe(6);
        //expect(await this.availableCountMethod()).toHaveLength(6);       //Wrong use of toHaveLength()
        //toHaveLength is for arrays and strings, not numbers.
        expect(this.selectedCountMethod()).toBe(0);
    }
}