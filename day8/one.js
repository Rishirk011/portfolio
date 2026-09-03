//array and methods
const games = ["vice city","rdr 2", "god of war", "nfs"];
console.log(games);

//push
games.push('call of duty 2');
console.log(games);

//pop
games.pop();
console.log(games);

//shift 
games.shift("froza horizon");
console.log(games);

//unshift
games.unshift();
console.log(games);

//includes method
console.log(games.includes("god of war"));

//index of method
console.log(games.indexOf("rdr 2"));

//changing an element through its index 
games[0] = "resident evil";
console.log(games);

//for loop 
console.log("");
console.log("for loop");
const length = games.length;

for(let i = 0; i< length; i++){
    console.log(games[i]);
}




//for in loop
console.log("");
console.log("for in loop");

for(let game in games){
    console.log(games[game]);
}


//foreach loop 
console.log("");
console.log("for each loop");

const nums = [10,20,30,40,50];
nums.forEach((num)=>{
    console.log(num * 2);
});

//map 
//tranforms every item
//the same procedure in for each returns undefined
console.log("");
console.log("map");

const squared = nums.map((num)=>{
    return num * 2
});

console.log(squared);

//filter
console.log("");
console.log("filter");

console.log(nums.filter((num)=> num % 3 !== 0));

//objects

const user ={
    name:"rishi",
    age:20,
    hobbies:{
        one:"reading",
        two:"sleeping",
        three:"overthinking"
    },
    degree:"bsc",
    course:"cs"
}
//bracket notation
console.log();
console.log("bracket notation");
console.log(user['hobbies']);

//dot notation
console.log();
console.log("dot notation");
console.log("name: "+user.name);


//es6 features

//array destructuting
const  arr = ['one','two','three'];
const one = arr[0];
const two = arr[1];

console.log();
console.log('array destructuring');
console.log(one);

//object destructuring
const obj = {name:"rishi", gender:"male", age:20};
const {name,age} = obj;
console.log();
console.log('object destructuring');
console.log("name: "+ name, "age: "+age);

//template literals
console.log();
console.log('template literals');

const place = "chennai";
console.log(`hi, my name is: ${name} and im from ${place}`);

//spread operators
console.log();

const list1 = ['one','two'];
const list2 = [...list1,'three'];

console.log('spread operators');
console.log(list2);

//spread for objects
const employee = {name:'mani',role:"developer"};
const updatedEmployee = {...employee,role:"tester"};

console.log();
console.log(updatedEmployee);
























