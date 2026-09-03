let list = document.querySelector(".list");
let btn = document.querySelector(".btn");
let ip = document.querySelector(".input")

let obj = ["rishi","kesh","modi","amit shah"];
let obj2 = [...obj,{title:"kanguva",ratingss:10.0}];
console.log(obj2);

let objects = [
    {
        name:"rishi",
        age:21,
        details:{
        hobby:"reading",
        isStudent:true,
        cgpa:[7.9,7.4,8.2,8.0]
        }
    },
    {
        name:"rashkesh",
        age:19,
        details:{
        hobby:"smoking",
        isStudent:false,
        cgpa:[10,5.5,7.5,8.0]
        }
    },
];

console.log(objects[1].details);

//map reduce and filter

let mapArr = [10,20,30,40,50];

mapArr.map((val)=>console.log(val));

const reduceValue = mapArr.reduce((acc,val)=>acc+val,0);

const filterValue = mapArr.filter((val)=> val % 4 !== 0);

console.log(reduceValue);
console.log(filterValue);

function addList(){
    const li = document.createElement("li");
    li.textContent = ip.value + " ";

    let button = document.createElement("button");
    button.textContent ="remove";
    button.className="remove";
    button.addEventListener("click",removeElement);
    
    li.appendChild(button);
    list.appendChild(li);

    ip.value ="";
}

btn.addEventListener('click',addList);

function removeElement(event) {
    event.target.parentElement.remove();
}

//lexical scope or hoisting
getData();

function getData(){

    console.log("data");

}

//closures
function counter(){
    let count = 0;
    function incCounter(){
        count++;
        return count;
    }
    return incCounter;
}

let inc = counter();

console.log(inc());
console.log(inc());







