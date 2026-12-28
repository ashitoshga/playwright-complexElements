import{test} from '@playwright/test';


//find common items(numbers/strings) from two arrays

const colors1 = ["pink", "blue", "green"];
const colors2 = ["red", "yellow", "blue", "green"];

const arr1 = [1, 2, 2, 3, 4];
const arr2 = [2, 2, 1, 4, 5, 6];

function findCommonElements<T>(arr1:T[], arr2:T[]):T[]
//<T>-->symbol indicates function is generic and can take numbers or strings
{
    const set = new Set(arr2);
    //array converted to a set obj that provides an efficient O(1) avg-time complexity for checking an item exists or not
    return arr1.filter(item=>set.has(item));
    //The filter method iterates through each element, with the arrow function defining the filtering criteria. 
    //It checks if the current element from the array exists in the set created. 
    //If it exists, it means the element is present in both arrays.
    //has(element), returns true if the specified element is in the set, and false otherwise.   
}


console.log(findCommonElements(colors1, colors2));
//Output-->blue green
console.log(findCommonElements(arr1, arr2));
//Output-->blue  green


//Other methods to find common items
//1. using indexOf() method -->returns the first occurence of the item and '-1' if does not found.
//2. using includes() method -->returns true if exist or false otherwise
//3. using for...loop --> compare each element with the target but less efficient for larger arrays

//1. using indexOf()
function findCommonElements2<T>(arr1:T[], arr2:T[]):T[]
{
    return arr1.filter(item=>arr2.indexOf(item) !==-1);
}
console.log(findCommonElements2(colors1, colors2));
//output-->[ 'pink', 'blue', 'green' ]-->Notice "pink" is also returned which is incorrect as
//The filter() method expects your function to return a boolean (true or false). 
//If you give it a number instead, JavaScript converts that number into a boolean:
//0 becomes false (Falsy)
// Any other number (like -1, 1, 2) becomes true (Truthy)
//JavaScript treats -1 as true and returns "pink"
//Fix is to add one more condition "!==-1"

//2. using includes()
function findCommonElements3<T>(arr1:T[], arr2:T[]):T[]
{
    return arr1.filter(item=>arr2.includes(item));
}
console.log(findCommonElements3(arr1, arr2));

//find different elements --> elements not present in both arrays
function findCommonElements4<T>(arr1:T[], arr2:T[]):T[]
{
    return arr1.filter(item=>!arr2.includes(item));
}
console.log(findCommonElements4(colors1, colors2));


//Shallow copy using a rest operator and slice() method
//a shallow copy creates a new object or array, but copies only the top-level properties. 
//If the original object contains nested objects or arrays, 
// the shallow copy will only copy their memory references, 
// meaning both the original and the copy will point to the same underlying nested data

const arr = ["red", "blue"];
const copyArr = arr;
const newArr = [...arr];
const newArr2 = arr.slice();
console.log("normal copy",copyArr);
console.log("Shallow copy using a rest operator",newArr);
console.log("copying a new array using slice method", newArr2);

interface mixPersonObj {
    height: string;
    weight: number;
    nestedObj: { name: string, address: string };
}
const person: mixPersonObj = { 
    height: "176 cm",
    weight: 72,
    nestedObj: { name: "Test", address: "India" }
}
const copyPerson = {...person}
const copyPerson2 = person;
console.log("Normal copy on the nested Obj", copyPerson2);
console.log("Shallow copy on the nested Obj", copyPerson);