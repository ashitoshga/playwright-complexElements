const arr  = [4,3,2,2,3,5,1,8];
//Use cmd+Shift+D to open debug console

//Another way to find dup index using filter()
//array.filter((item, index)=>...()

const dupItems = arr.filter((item, index)=>arr.indexOf(item) !== index);
console.log('dupItems using filter', dupItems);

const uniqueItem = new Set();
const duplicateNumber= new Set();
findDuplicates();

function findDuplicates(){
 for(const item of arr){
    if(uniqueItem.has(item))
    {
        duplicateNumber.add(item);
    }
    else{
        uniqueItem.add(item);
    }
 }
    console.log('dupItems using function', [...duplicateNumber]);
    console.log('unique items using function', [...uniqueItem]);
}