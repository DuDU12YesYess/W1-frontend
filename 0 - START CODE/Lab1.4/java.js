let count=0;
const counterBtn=document.getElementById("inc-btn");
const textEle=document.getElementById("couter-view");
counterBtn.addEventListener("click", render);

function render(event){
    count++;
    textEle.textContent=count;
    console.log("added 1");
}