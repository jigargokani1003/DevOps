console.log("Hi i am learning javascript!!!")

let fruits = ["banana","apple","grapes"];

//for of loop - jyda use hota he array ke liye  
for(let fruit of fruits){
    console.log("For of loop=======>",fruit)
}

// for in loop - index deta he ye 
for(let index in fruits){
    console.log("For in loop ", fruits[index]);
}

// Array destructering
let myArray = ["item1","item2", "item3","item4", "item5"];

let [ var1 , var2, ...restArray] = myArray;
console.log("var 1 value is ", var1)
console.log("var2 value is ",var2)
console.log("Rest array ",restArray)