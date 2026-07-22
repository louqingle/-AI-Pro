let type="小红书";


function setType(t){

type=t;

}
async function generate(){

let input=document.getElementById("input").value;

let output=document.getElementById("output");

output.innerText="AI正在创作中...";


let res=await fetch("/api/generate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

prompt:input,

type:type

})

});


let data=await res.json();


output.innerText=data.result;

}

