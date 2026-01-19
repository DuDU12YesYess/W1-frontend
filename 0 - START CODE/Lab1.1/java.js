const titleEle=document.getElementById("title");
const changeBtn=document.getElementById("btn");
changeBtn.addEventListener("click", whenClick);
function whenClick(event){
    console.log("Changed");
    titleEle.textContent="Welcome";
}