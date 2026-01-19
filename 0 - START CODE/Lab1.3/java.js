const typeBox=document.getElementById("username");
const greetBtn=document.getElementById("greet-btn");
const textEle=document.getElementById("message");
greetBtn.addEventListener("click",display);

function display(event){
    let userVal=typeBox.value;
    textEle.textContent="Hello " +userVal;
    console.log("get input");
}