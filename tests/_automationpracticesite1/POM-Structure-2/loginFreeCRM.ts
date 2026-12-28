import{Page} from '@playwright/test';
//POM stucture--String
// Elements-->Store web elements as strings 
//Actions/Functions-->Use Page.locator(<Elements>)
//Pass the elements(strings) directly into the locators
//Remember to initilize the page in constructor to use page.locator() method
//Limitation: Can only be used with xpath and CSS not able to use ARIA roles
//You can also store these locators in external json file and
//then parse this json file and use only required locators for a function

//Page object of login page
export class loginPg {

constructor  ( private page : Page){ 
        this.page = page;
    }

    //Use "=" to assign Values
    //Example-->Elements1 = {value:"abcd", value2:1234}
    //Use ":" to assign type
    //Example-->let page : Page


    private Elements = {
        userNameInput : "#user_name'",
        pwdInput : '#username_password',
        loginBtn : `(button', {name:'Log In'}))`,
        headerEle : '#about_header',
        logOffBtn : `'menuitem', {name:'Logout'}`,
        profileLogo : '#with-label',
        titleEle : `('heading', {name: /Welcome to the SuiteCRM/i, level: 1 })` 
    }

 

    async navigateURL(){
        await this.page.goto('https://demo.suiteondemand.com/index.php?action=Login&module=Users');
    };

    
    async login(userName:string, pwd:string){
        await this.navigateURL();
        await this.page.locator(this.Elements.userNameInput).fill(userName);
        await this.page.locator(this.Elements.pwdInput).fill(pwd);
        await this.page.locator(this.Elements.loginBtn).click();
        //const title = await this.titleEle.innerText();
        //await this.logOff();
        //return title;
        
    };
    
    async logOff(){
        await this.page.locator(this.Elements.profileLogo).hover();
        await this.page.locator(this.Elements.logOffBtn).waitFor({state:'visible'});
        await this.page.locator(this.Elements.logOffBtn).click();
    };
}