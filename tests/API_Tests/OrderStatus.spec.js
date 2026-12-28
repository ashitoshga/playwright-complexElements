import{test, expect, request} from '@playwright/test';
import fs from 'fs';
import { XMLParser } from 'fast-xml-parser';


//A SOAP/XML integration flow is failing intermittently with 500 errors. 
// Write pseudo-code or automation logic to: 
// 1. Read XML request payload 
// 2. Validate mandatory fields 
// 3. Log failed transaction details 
// 4. Retry the request 3 times before marking it failed 
// 5. Capture application response and error logs for debugging.
test('SOAP XML Request and Response validation' , async ({page})=>{

    //1. Read XML payload-->parse the XML using 'fast-xml-parser' (Install 3rd party library)
    const xmlPayLoad = fs.readFileSync('./request.xml', 'utf-8');

    //2. Validate mandatory fields
    const parser = new XMLParser();
    const xml = parser.parse(xmlPayLoad);
    expect(xml.Request.CustomerID).toBeDefined();
    expect(xml.Request.OrderID).toBeDefined();
    expect(xml.Request.Amount).toBeDefined();

    const apiContext = await request.newContext({
        baseURL : 'https://api.example.com'
    });

    //3. Log failed transcations
    //4. Retry the request 3 times
    
    let response;
    let retryCount = 0;
    let maxRetry = 3;

    while( retryCount < maxRetry ) {

        response = await apiContext.post('/soap-service', {

            headers: {
                'ContentType' : 'text/xml',
                'SOAPAction' : 'CreateOrder'
            },

            data : xmlPayLoad
        });

        console.log(`Attempt ${retryCount + 1}`);
        console.log(`Status ${response.status()}`);

        //Success
        if(response.status === 200){

            const responseBody = await response.text();
            console.log(responseBody);
            break;
        }
        
        //retry only for 500 server error:
        if(response.status === 500){
            
            console.log("500 Server error - retrying");
            
            console.log("Request XML");
            console.log(xmlPayLoad);

            console.log('Response');
            console.log(await response.text());

            retryCount++;
            
            await new Promise (resolve => setTimeout(resolve, 3000));
            }

            else {
                    break;
            }
            
            if (retryCount === maxRetry) {

                throw new Error ('SOAP request failed after 3 retries');
            }
            
        }

});
        
          
             
        
    
