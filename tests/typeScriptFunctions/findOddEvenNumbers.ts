

const arr1 = [1,2,3,4,5,6,7,8,9,10];

function findNumbers(arr: number []): object
{
 const evenNum = arr.filter(num=>num % 2 === 0);
 const oddNum = arr.filter(num=>num %2 !== 0)
    return {evenNum, oddNum};       //return type is Obj
}
console.log(findNumbers(arr1));
//output-->{ evenNum: [ 2, 4, 6, 8, 10 ], oddNum: [ 1, 3, 5, 7, 9 ] }





//Prime numbers
//A prime number is a number greater than 1 
// that can only be divided only by 1 and itself (like 2, 3, 5, 7).

function findPrimeNumbers(num : number)
{
    if (num <= 1){
        return false;
    }
        for (let i=2; i<num; i++){
         if (num % 2 == 0){
            return true;
         }
         else{
            return false;
         }
        }
        
    }
    console.log("Prime numbers are: " + arr1.filter(findPrimeNumbers))
    //Passing function return values as input into another method - filter()

