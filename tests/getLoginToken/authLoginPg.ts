import{request} from '@playwright/test';
import { ok } from 'assert';
import dotenv from 'dotenv';
dotenv.config();  //Loads .env file into process.env
 const BASE_URL = process.env.BASE_URL;
 const Email = process.env.EMAIL;


 interface Credentials{
    username: string;
    password: string;
 }

export class AuthLoginPage{
    private readonly baseUrl: string;
    private readonly credentials: Credentials;
    private token: string | null;   //private token: string|null=null;-->declaring type as string/null and assinging value to token as null
    //instead of this.token = null;

    constructor(){
        if(!process.env.BASE_URL || !process.env.EMAIL || !process.env.PASSWORD){
            throw new Error ('Missing required credentials');
        }
        this.baseUrl =  process.env.BASE_URL;
        this.credentials = {
            username: process.env.EMAIL,
            password: process.env.PASSWORD,
        };
        this.token = null;
    };

    async loginAndGetToken(){
        const context = await request.newContext();     //New context for a API request
        try{
        const response = await context.post(`${this.baseUrl}/login`, {data: this.credentials});     //Request payload
        if(!response.ok()){
            throw new Error (`login failed: ${response.status()} ${await response.statusText()}`);
        }
        const responseBody = await response.json();         //Response json
        this.token = responseBody.token;
        if(this.token=null){
            throw new Error ('login returned 200 but no Token present');
        }
        return this.token;
        }   //end of try block
        finally
        {
            await context.dispose();
        }
    }


}