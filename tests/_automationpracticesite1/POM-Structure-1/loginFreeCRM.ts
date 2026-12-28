import{Page, Locator} from '@playwright/test';
//POM structure - Locating elements using Property Factory--Recommended
//Create class variables and declare there types as Locator
//Use this to assign values 

//Page object of login page
export default class loginPg {

    page : Page;
    userNameInput : Locator;
    pwdInput : Locator;
    loginBtn : Locator;
    headerEle : Locator;
    logOffBtn : Locator;
    profileLogo : Locator;
    titleEle : Locator;


    //Locator properties assigned in the constructor
    constructor (page:Page){
        this.page = page;
        this.userNameInput = page.locator('#user_name');
        this.pwdInput = page.locator('#username_password');
        this.loginBtn = page.getByRole('button', {name:'Log In'});
        this.headerEle = page.locator('#about_header');
        this.logOffBtn = page.getByRole('menuitem', {name:'Logout'});
        this.profileLogo = page.locator('#with-label');
        this.titleEle = this.headerEle.getByRole('heading', {name: /Welcome to the SuiteCRM/i, level: 1 }) ;
    }

    async navigateURL(){
        await this.page.goto('https://demo.suiteondemand.com/index.php?action=Login&module=Users');
    }

    async login(userName:string, pwd:string){
        await this.navigateURL();
        await this.userNameInput.fill(userName);
        await this.pwdInput.fill(pwd);
        await this.loginBtn.click();
        const title = await this.titleEle.innerText();
        //await this.logOff();
        return title;
        
    }
    
    async logOff(){
        await this.profileLogo.hover();
        await this.logOffBtn.waitFor({state:'visible'});
        await this.logOffBtn.click();
    }
}