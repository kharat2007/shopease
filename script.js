// Replace script.js

const buttons = document.querySelectorAll(".card button");

buttons.forEach(button => {

button.addEventListener("click",()=>{

button.innerHTML="✔ Added";

button.style.background="#15803d";

});

});