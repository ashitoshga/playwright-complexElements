

//async way of JS/TS
console.log('Start: step-1');
setTimeout(()=>{
    console.log('Completed: step-2');
})
console.log('End: step-3');
//Output-->
//Start: step-1
//End: step-3
//Hello
//Promise { <pending> }
//Hello_new
//Completed: step-2     //Note: step-3 completed before step-2. It doesn't wait for timeout to complete


//A Promise-->May not be available immediately
const promise = new Promise((resolve)=>{
    setTimeout(()=> resolve("Success"),1000);
});
promise.then((result)=>{
    console.log(result);
})

const promise2 = new Promise((resolve)=>{
    setTimeout(()=> resolve("Success"),1000);
});
promise2.then((result)=>{
    console.log(result);
})


//Async and Await
function greet(){
    return "Hello";
}
console.log(greet());   


//The async keyword automatically wraps the return value inside a Promise.
//The above code is equivalent to:
async function greet_new(){
    const msg = await Promise.resolve("Hello_new");
    console.log(msg);
}
console.log(greet_new());   