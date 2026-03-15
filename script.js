function showMessage(){

let name = document.getElementById("name").value;
let topic = document.getElementById("topic").value;
let like = document.getElementById("like").checked;

let message = "Hello " + name + ". Your favorite topic is " + topic + ".";

if(like){
message += " You like technology!";
}

document.getElementById("result").innerText = message;

}