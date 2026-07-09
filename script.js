function appendValue(val){
document.getElementById("result").value+=val;
}

function clearResult(){
document.getElementById("result").value="";
}

function calculate(){
document.getElementById("result").value=
eval(document.getElementById("result").value);
}