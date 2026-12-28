//Your task is to write a function that takes an array of words and analyzes them.
// The Challenge InstructionsCreate a function called analyzeWords.
// It should accept an array of strings as its input argument.
// It must return an object with two pieces of information
// :totalCount: A number representing the total number of words in the array.
// longWords: A new array containing only the words that have more than 4 characters.

const words : string[] = ["abc", "Ashitosh", "test", "system"]
function analyzeWords(arr: string[]): {totalCount: number, longestWords: string[]}
{
    
    const reversedArray = [...arr].reverse();   //Making a shollow copy before reverse and filter operations
    console.log("Reversed array is: "+reversedArray);

    const longestWords = arr.filter(item=>item.length>4);
    const totalCount = longestWords.length;
    return {totalCount, longestWords};
}
console.log("Words having more than 4 chars", analyzeWords(words));



//Problem-2: Find only the longest word-->example Ashitosh

    function findLongestWord(arr: string[]): {totalCount: number, longestWords: string}
    {
        const longestWords = arr.reduce((currentLongest, currentWord)=>{
            if(currentWord.length>currentLongest.length){
                return currentWord;
            }
            return currentLongest;
        }, "");
        console.log(longestWords);

        const totalCount = longestWords.length;
        //return objects
        return {totalCount, longestWords};
    }
    console.log("Longest word and length is: ", findLongestWord(words));
    //console.log("Longest word and length is: " + findLongestWord(words));--> this will print 
    //Longest word and length is: [object Object]-->look explaination below:

    //When to use "+" and ","

    //Use "+" to concanate only strings or numbers. Do not use it with the objects like the above
    const name = "Ashitosh";
    console.log("the value of user using + is: " +name);    //Output will be "[object Object]" using "+"

    //Use "," to debugging and inspecting objects and its properties 
    const user2 = {name: "Gajare"};               
    console.log("the value of user using comma is: ", user2);   //Output will be "{ name: 'Ashitosh' }" using ","

    //Template literals
    //Use ${} to extract values from the variables
    //Use `...` backticks to replace "" and '' 
    
    console.log(`the value of user using Template literal is: ${(name)}`);

    //Use JSON.stringify() to convert objects into the String
    //Converts a JavaScript value to a JavaScript Object Notation (JSON) strings
    console.log(`the value of user using JSON.stringify is: ${JSON.stringify(user2)}`)

    //Multiple lines using "\n" 
    const address = "S.no. 52/4, \n Galande Nagar, \n Vadgaon Sheri, \n Pune 14."
    console.log('Address using \n' +address);

    //Multiple lines without using "\n" 
    const address2 = 
    `S.no. 52/4, 
    Galande Nagar, 
    Vadgaon Sheri, 
    Pune 14`
    console.log('Address using backticks \n' +address2);

    //Math operations inside string
    const itemsCount = 3;
    const pricePerItem = 10;

    console.log('Addition is: ', itemsCount+pricePerItem);
    console.log('concatation value of string is: '+ itemsCount+pricePerItem);
    console.log('Multiplication is: '+ itemsCount*pricePerItem);
    console.log('Substraction is: ',itemsCount-pricePerItem);
    console.log('Mod remainder is: '+ itemsCount%pricePerItem);


    //Shallow copy [...]
    //you create a new array or object container, 
    // but you copy over the references (memory shortcuts) of the items inside it, 
    // rather than creating completely new versions of those items
    //Example: Think of it like making a new contact list on your phone. 
    // You have a brand new list, but the phone numbers inside still point to the exact same real-life people.
    
    //Numbers, strings, and booleans are stored directly. 
    // If you change a copied primitive, the original does not change.
    const originalColors = ["pink", "blue", "green"];
    originalColors.pop();
    const copiedColors = [...originalColors];
    copiedColors.reverse();
    copiedColors.push("yellow");
    console.log("Original:", originalColors); // ["pink", "blue"] -> Unchanged!
    console.log("Copied:  ", copiedColors);   // ["blue", "pink", "yellow"]
    

    //Objects and arrays are stored as pointers (memory addresses).
    const originalUsers = 
    [
    { id: 1, name: "Ashitosh" },
    { id: 2, name: "Alex" } ];
    
    const copiedUsers = [...originalUsers];
    copiedUsers.reverse(); 
    copiedUsers[0].name = "Alexander"; 
    console.log(copiedUsers[0].name); // Output: "Alexander"
    console.log(copiedUsers[1].name); // Output: "Alex"

    console.log(originalUsers[0].name); // Output: "Alexander"
    console.log(originalUsers[1].name); // Output: "Alex"