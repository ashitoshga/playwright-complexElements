const user = [
    //Key: value pair
{name: "John", Age:20, id:1},
{name: "Adam", Age:22, id:2},
{name: "John", Age:20, id:3},
{name: "Mary", Age:40, id:4},
{name: "Adam", Age:10, id:5},
]

function findConcurrentName(){
    const nameCount = {};
    let count = 0;
    console.log(user.length);
    
    for (let i=0; i<user.length; i++){
        const nameKey = user[i].name;
        //Another way to count the name occurences
        //nameCount[name] = (nameCount[name] || 0) + 1;

        //Another way to count the name occurences
        if (nameKey in nameCount){
            //nameCount[name] += 1;     //shorthand way to increment the value of the key

            count = count + 1;
            nameCount[nameKey] = count;
        } else {
            //nameCount[name] = 1;
            count = 1;
            nameCount[nameKey] = count;
        }   
        console.log(nameCount);
    }   
    return nameCount;
}
//console.log(findConcurrentName());

function findSameAge() {
    const ageCount = {};
    for (let i=0; i<user.length; i++){
        const ageKey = user[i].Age;
        if (ageKey in ageCount){
            //if the key (user[i].Age) already exists, then increment the Key value by 1
            ageCount[ageKey] += 1;
            //You can also add another key and value to the object array
            ageCount["test1"] = i;
        } else {
            ageCount[ageKey] = 1;
            ageCount["test2"] = i;
        }
        ageCount["AdditionalKey"] = i;
        console.log(ageCount);
    }
    return ageCount;
}
console.log(findSameAge());

