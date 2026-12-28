//When to use arrays and when to use objects in JavaScript
//-->Two types of collection: Objects and Arrays

//Arrays
//If its group of entities with similar properties, type/shape and order matters, use an array. 
//manipulating individual elements, filtering, sorting, mapping, reducing, etc.

//Objects
//If its a single entity with named properties, use an object.
//manipulating individual properties

//A list of ordered strings-->Array-->Use index <array name>[index]
const names = ["John", "Adam", "Mary", "Peter", "Zack"];        //Prmitive data type--String
console.log('Array values:', names[0], names[1]);

//An item with named properties-->Object
const user1 = {name: "John", Age:20, id:1};                    //object data type
console.log('Object values:', user1.name, user1.Age);

//Mixed data types-->Array of objects-->Use array<obj name>[index] and then key name to access the value
const userArray = [
    //Key: value pair
{name: "John", Age:20, id:1},
{name: "Adam", Age:22, id:2},
];
console.log('Array of objects values:', userArray[0].id, userArray[1].name);
//To access the values of an array of objects, 
// use the index of the array and the key of the object. 
// For example, to access the name of the first user in the userArray, use userArray[0].name
// To access the age of the second user, use userArray[1].Age 

//Misc array
const miscObj = {
    colors: ["red", "white", "green"], 
    numbers: [1,2,3], 
    boolean: [true, false], 
    mixed: ["red", 1, true, {name: "John", Age:20, id:1}]
            };
console.log('colors key and array values:', miscObj.colors[2]);
console.log('numbers key and array values:', miscObj.numbers[2]);
console.log('mixed key values:', miscObj.mixed[0], miscObj.mixed[1], miscObj.mixed[2], miscObj.mixed[3].name, miscObj.mixed[3].id);
//To access the values of an object with arrays, 
// use the key of the object and the index of the array. 
// For example, to access the first color in the colors array, use miscObj.colors[0]
// To access the second number in the numbers array, use miscObj.numbers[1]

//Array operations
//Mutable operations: push(), pop(), shift(), unshift(), splice()
const colors = ["red", "white", "green", "white", "blue"];
// colors.findIndex(colors.red); //returns the index of the first occurrence of the specified value in the array
console.log('index of "red":', colors.indexOf("red")); //returns the index of the first occurrence of the specified value in the array
console.log('index of last "white":', colors.findLastIndex(color => color === "white")); //returns the index of the last occurrence of the specified value in the array

//push()
colors.push("pushedItem"); //adds a new element to the end of the array
console.log('Pushed array after adding last item is :', colors); //returns the last element of the array
//upshift()
const mixed = ["red", 1, true];
mixed.unshift("unshiftedItem"); //adds a new element to the beginning of the array
console.log('Unshifted array after adding First item is :', mixed); //returns the first element of the array


//pop()
const numbers = [1,2,3, 'poppedItem'];
numbers.pop(); //removes the last element from the array
console.log('Popped array after removing last item is :', numbers); //returns the last element of the array
//shift()
const boolean = ['shiftedItem', true, false,];
boolean.shift(); //removes the first element from the array
console.log('Shifted array after removal of the First item is :', boolean); //returns the first element of the array


//splice()
const misc1 = ["red", "white", "green"];
const misc2 = ["red", "white", "green"];
const misc3 = ["red", "white", "green"];
const misc4 = ["red", "white", "green"];
const misc5 = ["red", "white", "green"];
const misc6 = ["red", "white", "green"];
const misc7 = ["red", "white", "green"];
const misc8 = ["red", "white", "green"];
const misc9 = ["red", "white", "green"];
const misc10 = ["red", "white", "green"];

   
//Splice()-->splice() returns an array of the items that were deleted, while changing your original array directly.

//array.splice(startIndex, deleteCount, item1, item2, ...);
//startIndex: The position where you want to start changing the array.
//deleteCount: How many items you want to remove (set to 0 if you only want to insert items).
//item1, item2... (Optional): The new items you want to insert into the array at that position.

misc1.splice(0,0, "splicedItem");   //start at 0 and delete/replace nothing, add an item at starting index
//replace 0 item from index 0 and add a new item at the index 0
console.log('Spliced array after modification misc1 is :', misc1);
//output-->["splicedItem", "red", "white", "green"]

misc2.splice(0,1, "splicedItem");    
//replace 1 item from index 0 and add a new item at the index 0
console.log('Spliced array after modification misc2 is :', misc2);
//output-->["splicedItem", "white", "green"]

misc3.splice(0,2, 'splicedItem');   
//replace 2 item from index 0 and add a new item at the index 0 
console.log('Spliced array after modification misc3 is :', misc3);
//output-->["splicedItem", "green"]

misc4.splice(1,0, 'splicedItem');    
//replace 0 item from index 1 and add a new item at the index 1 
console.log('Spliced array after modification misc4 is :', misc4);
//['red', 'splicedItem', 'white', 'green']

misc5.splice(1,1, 'splicedItem');    
//replace 1 item from index 1 and add a new item at the index 1 
console.log('Spliced array after modification misc5 is :', misc5);
//['red', 'splicedItem', 'green']

misc6.splice(1,2, 'splicedItem');    
//replace 2 items from index 1 and add a new item at the index 1 
console.log('Spliced array after modification misc6 is :', misc6);
//['red', 'splicedItem']

misc7.splice(2,0, 'splicedItem');   
//replace 0 item from index 2 and add a new item at the index 2 
console.log('Spliced array after modification misc7 is :', misc7);
//['red', 'white', 'splicedItem', 'green']

misc8.splice(2,1, 'splicedItem');    
//replace 1 item from index 2 and add a new item at the index 2 
console.log('Spliced array after modification misc8 is :', misc8);
//['red', 'white', 'splicedItem']

misc9.splice(2,2, 'splicedItem');    
//replace 2 items from index 2 and add a new item at the index 2 
console.log('Spliced array after modification misc9 is :', misc9);
//['red', 'white', 'splicedItem']




//Array operations with objects
const user2 = [
    {name: "John", Age:20, id:1},
    {name: "Adam", Age:22, id:2},
    {name: "Mary", Age:40, id:3},
    {name: "Peter", Age:30, id:4},
    {name: "Zack", Age:25, id:5},
];
user2.push({name: "Mike", Age:35}); //adds a new object to the end of the array
console.log('Pushed item in the user2 array is :', user2.forEach(user => console.log(user.name, user.Age, user.id)));

const user3 = [
    {name: "John", Age:20, id:1},
    {name: "Adam", Age:22, id:2},
    {name: "Mary", Age:40, id:3},
    {name: "Peter", Age:30, id:4},
    {name: "Zack", Age:25, id:5},
];
user3.pop(); //removes the last object from the array
console.log('Popped array is :', user3.forEach(user => console.log(user.name, user.Age, user.id)));  

const user4 = [
    {name: "John", Age:20, id:1},
    {name: "Adam", Age:22, id:2},
    {name: "Mary", Age:40, id:3},
    {name: "Peter", Age:30, id:4},
    {name: "Zack", Age:25, id:5},
];
user4.shift(); //removes the first object from the array
console.log('Shifted array is :', user4.forEach(user => console.log(user.name, user.Age, user.id)));

const user5 = [
    {name: "John", Age:20, id:1},
    {name: "Adam", Age:22, id:2},
    {name: "Mary", Age:40, id:3},
    {name: "Peter", Age:30, id:4},
    {name: "Zack", Age:25, id:5},
];
user5.unshift({name: "Sam", Age:28, id:0}); //adds a new object to the beginning of the array
console.log('Unshifted array is :', user5.forEach(user => console.log(user.name, user.Age, user.id)));

const user6 = [
    {name: "John", Age:20, id:1},
    {name: "Adam", Age:22, id:2},
    {name: "Mary", Age:40, id:3},
    {name: "Peter", Age:30, id:4},
    {name: "Zack", Age:25, id:5},
];

user6.splice(1, 1, {name: "Tom", Age:32, id:7}); //removes 1 object at index 1 and adds a new object at index 1
console.log('Spliced array is :', user6.forEach(user => console.log(user.name, user.Age, user.id)));


//Does not mutate the original array, but returns a new array with the modified values.
//Array operations with objects using map(), filter(), reduce()
const user7 = [
    {name: "John", Age:20, id:1},
    {name: "Adam", Age:22, id:2},
    {name: "Mary", Age:40, id:3},
    {name: "Peter", Age:30, id:4},
    {name: "Zack", Age:25, id:5},
];
const userNames1 = user7.map(user => user.name); //creates a new array with the names of the users
const userAges1 = user7.map(user => user.Age); //creates a new array with the ages of the users
console.log('Mapped array is :', userNames1, userAges1);
console.log('Original array is :', user7.forEach(user => console.log(user.name, user.Age, user.id))); //original array is not modified

const userAges = user7.filter(user => user.Age < 25); //creates a new array with the users less than 25
console.log('Filtered array is :', userAges.forEach(user => console.log(user.name, user.Age, user.id)));

const totalAge = user7.reduce((acc, user) => acc + user.Age, 0); //calculates the total age of the users
console.log('Reduced array is :', totalAge);

const reducedUser = user7.reduce((acc, user) => {
    acc[user.id] = user;
    return acc;
}, {}); //creates a new object with the users id as the key and the user object as the value
console.log('Reduced array is :', reducedUser);

//Immutable operations: map(), filter(), reduce(), slice()
//These will not change the original array, but return a new array. 
//Or use a shallow copy of the original array 
// using the spread operator [...array] or Array.from(array) to create a new array.