
//name
let nameBtn = document.querySelector(".name-btn");
let name = document.querySelector("h1");
let nameInput = document.querySelector(".nameInput");


nameBtn.addEventListener('click',(e)=>{
    if(nameInput !== "")
        name.textContent = nameInput.value;

    nameInput.value ="";
});


//3 subjects and marks

//SUBJECT MARK INPUT
let htmlMark = document.querySelector(".htmlMark");
let htmlBtn = document.querySelector(".htmlBtn");
let htmlMarkDis = document.querySelector(".htmlMarkDis");
htmlBtn.addEventListener('click',(e)=>{
        let markval = Number(htmlMark.value) || 0;
        htmlMarkDis.textContent = "html: "+ markval;    
        totalMark.push( Number(htmlMark.value));
        totalMarkDis.textContent = "total: "+totalMark.reduce((acc,val)=> acc+val,0);

});

let cssMark = document.querySelector(".cssMark");
let cssBtn = document.querySelector(".cssBtn");
let cssMarkDis = document.querySelector(".cssMarkDis");
cssBtn.addEventListener('click',()=>{
    if(cssMark !== ""){
        cssMarkDis.textContent = "css: "+ Number(cssMark.value);    
        totalMark.push(Number(cssMark.value));
        totalMarkDis.textContent = "total :"+totalMark.reduce((acc,val)=> acc+val,0);
    }
});

let jsMark = document.querySelector(".jsMark")
let jsBtn = document.querySelector(".jsBtn");
let jsMarkDis = document.querySelector(".jsMarkDis");

let totalMark = [];

let totalMarkDis = document.querySelector(".total");

jsBtn.addEventListener('click',()=>{
    if(jsMark !== ""){
        jsMarkDis.textContent ="js: "+ Number(jsMark.value);    
        totalMark.push(Number(htmlMark.value));
    }
    totalMarkDis.textContent ="total: "+ totalMark.reduce((acc,val)=> acc+val,0);

    
});






