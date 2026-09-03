//roll no
let roll_no = 20;

//dept
const dept = "bsc cs";

//status
let status = "present";

//redeclare
status = "absent";

let def;

// primitive
/*
console.log(typeof(10));
console.log(typeof("string"));
console.log(typeof(true));
console.log(typeof(null));
console.log(typeof(def));
*/

//operators

let res = add(10,20);

function add(a,b) {
    return a+b;
}

const mul = ((n)=> n * n);

//sum, sub, mul, dev
//comparison and or not

function maths(a,b,operation){

    if(operation === "sum")
        return "sum: "+ a + b;

    else if(operation === "sub")
        return "sub: " +a - b;

    else if(operation === "mul")
        return "product: "+ a * b;

    else if(operation === "div")
        return "div: "+ a / b;

}
console.log(maths(10,5,"sum"));

//comparison
const isAbsent = true;

function grade(present,tot){

    if(!present){

        if(tot >= 90)
            return "topper";

        else if(tot >= 80 && tot < 90)
            return "above avg";

        else if(tot >= 70 && tot <80)
            return "average";

        else if(tot >= 60 && tot < 70)
            return "pass";

        else 
            return "fail!";
    }
    
    else 
        return "student is absent";

}

console.log("");
console.log(grade(false,59));




