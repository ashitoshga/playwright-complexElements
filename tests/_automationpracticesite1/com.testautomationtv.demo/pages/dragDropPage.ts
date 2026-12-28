import { Page, Locator } from '@playwright/test';
import { Day } from '../test-data-download/days';

export class DragDropPage {
    private readonly dragSource : Locator;
    private readonly dropTarget : Locator;
    private readonly resetAllDaysBtn : Locator;

    constructor(private readonly page: Page){
        this.dragSource = this.page.getByRole('list', {name:'Available days list'});
        this.dropTarget = this.page.getByRole('list', {name:'Selected days list'});
        this.resetAllDaysBtn = this.page.getByRole('button', {name:'Reset All Days'});
    }

    availableDaysCount(): Locator {     //using normal method to return the locator to get the count()
        return this.dragSource.getByRole('listitem');
    }

    get selectedDaysCount(): Locator {      //using get keyword for getter method to return the locator to get the count()
        return this.dropTarget.getByRole('listitem');
    }

    availableDay(dayName:string): Locator{
        return this.dragSource.getByRole('listitem').filter({hasText:dayName});
    }

    //async dragDayToSelected(day:string){      //Note changed day type from string to type of Day
    //await this.availableDay(day).dragTo(this.dropTarget);     
    //dragTo is not working here

    async dragDayToSelected(day:Day){
        //Using Keyboard actions as mouse event is also failed
        await this.availableDay(day).focus();
        await this.availableDay(day).press('Enter');
        await this.dropTarget.focus();
        await this.page.keyboard.press('Enter');
    }
    
    async availableDays(): Promise<Number>{
        const listItems = this.dragSource.getByRole('listitem');
        await listItems.first().waitFor();
        const count =  await this.dragSource.getByRole('listitem').count();
        return count;
    }

    async selectedDays(): Promise<Locator>{
        return this.dropTarget.getByRole('listitem');
    }

    async resetAllDays(){
        await this.resetAllDaysBtn.click();
    }

    
}