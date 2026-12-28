import{Locator, Page} from '@playwright/test';
//POM stucture--Getter methods instead of constructor fields-Parameterized / dynamic locator methods
//Locators are lazy either way. 
// Larger page classes sometimes prefer getters to cut constructor boilerplate; 
// others stick with constructor fields since it reads closer to Page Factory. 
// For ecommerce Product grids, cart rows, order history — anywhere the same markup repeats


//Page object of login page
export default class ProdcutListingPage{

constructor( private page: Page){ 
    }

    //Use "=" to assign Values
    //Example-->Elements1 = {value:"abcd", value2:1234}
    //Use ":" to assign type
    //Example-->let page : Page
 
    async productCard(name: string): Promise<Locator>{
        return this.page.getByRole('listitem').filter({ hasText: name });
    }

    async addtoCartItem(name: string): Promise<Locator>{
        return this.page.getByRole('button').filter({hasText: name});
    }

}

