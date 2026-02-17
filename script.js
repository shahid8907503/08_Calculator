const buttons = [
"C","⌫","%","/",
"7","8","9","*",
"4","5","6","-",
"1","2","3","+",
"0",".","copy","="
];

const keysDiv = document.getElementById("keys");
const screen = document.getElementById("screen");

buttons.forEach(b=>{
let btn=document.createElement("button");
btn.textContent=b;
btn.className="key";

if("/*-+%".includes(b)) btn.classList.add("op");
if(b==="=") btn.classList.add("eq");
if(b==="C") btn.classList.add("danger");

btn.onclick=()=>press(b);
keysDiv.appendChild(btn);
});

function press(v){

if(v==="C"){
screen.value="";
history.textContent="";
return;
}

if(v==="⌫"){
screen.value = screen.value.slice(0,-1);
return;
}

if(v==="copy"){
navigator.clipboard.writeText(screen.value);
return;
}

if(v==="="){
calc();
return;
}

screen.value += v;
}

function calc(){
try{
let exp = screen.value.replace(/%/g,"/100");
let result = Function("return "+exp)();
history.textContent = screen.value + " =";
screen.value = result;
}catch{
screen.value="Error";
}
}

/* Keyboard support */

document.addEventListener("keydown",e=>{
if("0123456789+-*/.%".includes(e.key))
screen.value += e.key;

if(e.key==="Enter") calc();
if(e.key==="Backspace") screen.value=screen.value.slice(0,-1);
if(e.key==="Escape") screen.value="";
});

/* Theme toggle */

function toggleTheme(){
document.body.classList.toggle("light");
}
