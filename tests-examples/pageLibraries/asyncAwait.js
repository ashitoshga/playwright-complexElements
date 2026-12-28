//Async - it makes function to return a promise
//Await - it makes function to wait for a promise to resolve/reject
//both async and await goes hand-in-hand

async function walkDog(){
    //when async keyword is used then function must return a promise
    return new Promise(()=>{

        setTimeout(()=>{
            const dogWalked = false;
            if(dogWalked)
            {
                resolve("Dog has been walked already");
            }
            else
                
                    {
                        reject("Dog has NOT been walked, pls walk the dog");
                    }
                
        })
    })
    
}
function cleanKitchen(){

    
}
function takeOutTrash()
{

}
//traditional way of writing the async functions into the sync mode:
walkDog().then(value=>{console.log(value);return cleanKitchen()})
        .then(value=>{console.log(value);return takeOutTrash()})
        .then(value=>{console.log(value);console.log("Finished All")})
        .catch(error=>console.error(error))
//Async and await both allows user to write the asynchronous code in the synchronous manner

async function doChores(){//Async will return a promise 
    const walkDogResult = await walkDog();///Await will wait for a promise to return
    console.log(walkDogResult);
    return walkDogResult;

}