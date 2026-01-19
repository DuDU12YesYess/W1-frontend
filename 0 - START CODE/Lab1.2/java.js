const boxEle=document.getElementById("box");
const colorBtn=document.getElementById("color-btn");
colorBtn.addEventListener("click",changeBg);

function changeBg(event){
    console.log("Clikced");
    boxEle.style.backgroundColor="red";
}
