let person = {
    name:"Jigar",
    age: 23,
    hobbies: ["football", "cricket", "music"]
}

// how to access the objects key value 
console.log(person.hobbies)

// if we want to add the key value 
person.gender = "male";
console.log(person);

// dot vs bracket notation
console.log("braket notation",person.hobbies)

// when we use the bracket notation 
// 1. usecase - when we have key with spaces in between 
let school = {
    name: "K J somiaya",
    "branch name": "comps"
}

console.log(school["branch name"])

// 2nd usecase is when we want to add the defined key 

let key = "rank"
school[key] = 1;

console.log(school)



console.log("===== HOW TO LOOP OVER AN OBJECT ======")
// There are majorly 2 ways to loop over an object 
// 1. for in loop
// 2. object.keys

let student = {
    name: " jigar",
    age: 24,
    job: "Backend developer"
}

// for in loop
for( let key in student){
    // console.log("key is", key)
    console.log(`${key}: ${student[key]}`)
}


// object.keys()
console.log(Object.keys(student))

// ab object.keys() array return krta he toh hum ispe for of loop laga sakte he 
for(let key of Object.keys(student)){
    console.log("Inside for of loop",student[key])
}

console.log("===================== SPREAD OPERATOR IN OBJECTS =====================")

let obj1 = {
    key1: "value1",
    key2: "value2"
}

let obj2 =  {
    key3: "value3",
    key4: "vale4"
}

let newObj = {...obj1, ...obj2}
console.log("new obj is this ====>",newObj)

console.log("=============== OBJECT DESTRUCTURING ================")

const obj5 = {
    color: "red",
    shape: "sqaure",
    material: "solid"
}


const {color:val1, shape:val2 } = obj5

console.log("After destructuring color is",val1)


const data = [
    {
        name: "binit",
        package: 9,
        role: "frontend dev"
    },
    {
        name: "adarsh",
        package: 4,
        role: "drag and drop developer"
    },
    {
        name: "jigar",
        package: 3.8,
        role: "Backend dev"
    }

]

const [{package},{role}]  = data;
console.log("user 1 is ",package)
console.log("user 2 is ",role)