//Add items into an array

const names = ['John', 'Adam', 'Mary', 'Peter', 'Zack'];
const namesConcat = names.concat('ConcatedItem'); //adds a new item to the end of the array
console.log('Concatenated array is :', namesConcat);
const namesPlusStart = [...names, 'SpreadItem']; //adds a new item to the end of the array  
console.log('Added item with Spread operator:', namesPlusStart);
const namesPlusEnd = ['UnshiftedItem', ...names]; //adds a new item to the beginning of the array
console.log('Added item with Spread operator:', namesPlusEnd);

const namesPlusMiddle = [...names.slice(0,2), 'InsertedItem', ...names.slice(2)]; //adds a new item in the middle of the array
console.log('Added item in the middle with Spread operator:', namesPlusMiddle);
//here the copied array is sliced into two parts, the first part is from index 0 to 2 (not including 2) 
// and the second part is from index 2 to the end of the array. Then the new item is added in between the two parts.

//Slice() method returns a shallow copy of a portion of an array 
// into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. 
// The original array will not be modified.

//Adding and removing items from the objects
//it’s simple to add properties anywhere 
// since there’s no concept of beginning/middle/end, and fast, since we don’t need to iterate
const box = {width: 10, height: 20, color: 'red'};

//immutable way --> to add a new property to an object
const newBox = {...box, id:1}; //adds a new property to the object
console.log('Added property to the object without modifying the original, newBox :', newBox);
//output: newBox = {width: 10, height: 20, color: 'red', id: 1} 
console.log('Added property to the object without modifying the original, box :', box);
//output: box = {width: 10, height: 20, color: 'red'}

//mutable way --> to add a new property to an object
box.id = 1; //adds a new property to the object
console.log('Added property to the object by modifying the original obj, both box and newBox :', box);
//output: box and newBox both = {width: 10, height: 20, color: 'red', id: 1}

//mutable way to remove a property from an object-->Use delete method
delete box.color; //removes the color property from the object
console.log('Removed color property from the object by modifying the original obj, box :', box);
//output: box = {width: 10, height: 20, id: 1}


//Deleting a property from an object
//immutable way to remove a property from an object
const newBox2 = (({color, ...del}) => del)(box); //removes the color property from the object
console.log('Removed color property from the object :', newBox2);
const newBox3 = (({width, ...del}) => del)(box); //removes the color property from the object
console.log('Removed width property from the object :', newBox2);

const colors = ["red", "white", "green"];

const colors1 = ["red", "white", "green"];
const colors1_1 = colors1.slice(0,0) 
console.log('colors0_1: ', colors1_1);  //Blank

const colors2 = ["red", "white", "green"];
const colors2_2 = colors2.slice(0,1) 
console.log('colors0_1: ', colors2_2);   // ['red'] start from 0 and return 1 item

const colors3 = ["red", "white", "green"];
const colors3_3 = colors3.slice(0,2) 
console.log('colors0_2: ', colors3_3);  //['red', 'white'] start from 0 and return 2 items

const colors4 = ["red", "white", "green"];
const colors4_4 = colors4.slice(1,0) 
console.log('colors1_0: ', colors4_4);  //Blank

const colors5 = ["red", "white", "green"];
const colors5_5 = colors5.slice(1,1) 
console.log('colors1_1: ', colors5_5);  //Blank

const colors6 = colors.slice(1,2) 
console.log('colors6: ', colors6);  //['white']

const colors7 = colors.slice(2,0) 
console.log('colors7: ', colors7);  //Blank

const colors8 = colors.slice(2,1) 
console.log('colors8: ', colors8);  //Blank

const colors9 = colors.slice(2,2) 
console.log('colors9: ', colors9);  //Blank

const colorsWithoutLast = colors.slice(0, -1)   //removes the last occurrence of "white" from the array
console.log('Removed last item from the array:', colorsWithoutLast);
//output: colorsWithoutLast = ["red", "white", "green", "white"]

const colorsWithoutFirstAndLast = colors.slice(1, -1)
console.log('Removed First and last item from the array:', colorsWithoutFirstAndLast);
//output: colorsWithoutLast = ["red", "white", "green", "white"]

const colorsWithoutMiddle = [...colors.slice(0,2), ...colors.slice(3)]; //removes the middle occurrence of "white" from the array
console.log('Removed middle item from the array:', colorsWithoutMiddle);
//output: colorsWithoutMiddle = ['red', 'white', 'white', 'blue']

const colorsWithoutWhite = colors.filter(color => color !== "white"); //removes all occurrences of "white" from the array
console.log('Removed all occurrences of "white" from the array:', colorsWithoutWhite);
//output: colorsWithoutWhite = ["red", "green", "blue"]



const colorsMinusBlue = [...colors.filter(color=>color !== 'blue')];
console.log('Filtered except Blue color:', colorsMinusBlue);
//output: colorsWithoutMiddle = ['red', 'white', 'white', 'white']
const colorsWithOnlyBlue = [...colors.filter(bl => bl == 'blue')];
console.log('Filtered only Blue color:', colorsWithOnlyBlue);
//output: colorsWithoutMiddle = ['blue']

//Like adding a property to an object, 
// removing an object property is simple no matter where in the object 
// (since there’s not really a concept of ‘where’ something is in an object).

//copy colors array into a new obj
const {color, ...colorslessBox} = box;
console.log('filtered blue color array',colorslessBox);

//Updating an array:
const fruits = ['apple', 'banana', 'mango', 'watermelon'];
const fruitsNew = [...fruits.slice(0,2), 'InsertedFruit', ...fruits.slice(2)];
//Slice spilts fruits array into two arrays: Slice index starts from Zero-0
//first array starts from 0 to 2 -->apple, banana Note-->item at index 2 is ignored
//second array starts from 2 -->mango, watermelon
console.log('updated array fruitsNew is:', fruitsNew);
//output: ['apple', 'banana', 'InsertedFruit', 'mango', 'watermelon']

//Another way:
const fruitsCopy = fruits.slice();
fruitsCopy[1] = 'InsertedItem';         //Added an item at index 0,1 : removed banana and added new item after that
console.log('updated array fruitsCopy is:', fruitsCopy);

//Another way: When index is not known using map to create a new array
const newFruits = fruits.map( fruit=>{
    if(fruit === 'banana') return 'avacado';    //replace banana with avacado
    return fruit;
});
console.log('updated array newFruits is: ', newFruits);

//Updating objects
const box5 = {height:1, width:1, color:'red'};
//Immutabley-->Not changing the original obj
const weightBox = {...box5, weight:1};        //Adding a new property
console.log('updated object weightBox is: ', weightBox);
const blueBox = {...box5, color:'voilet'}
console.log('updated object blueBox is: ', blueBox);

//Accessing array elements:
const fruitsArray = ['apple', 'banana', 'mango', 'watermelon'];
const findItem = fruitsArray.find(fruit=>fruit === 'apple');
console.log('find item in array: ', findItem);

//Accessing object items:
const box7 = {width: 4, height: 3, color: 'blue' };
console.log('find item--height value in the obj ', box7.height);

//Iteration using for..each
fruits.forEach(fruit => console.log('each item in the array is, ', fruit));

//Array methods
const fruitsArray2 = ['apple', 'banana', 'mango', 'watermelon'];
const bool = fruitsArray2.includes('apple');
console.log('check if item includes', bool);

const totalLetters = fruitsArray2.reduce((total, name)=>{
    return total + name.length;}, 0);
console.log('Using reduce method totalLetters are', totalLetters);