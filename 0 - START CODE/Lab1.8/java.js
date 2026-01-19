let fruits = ["Apple","Banana","Orange","Mango"];
const valueBox=document.getElementById("new-fruit");
const list = document.getElementById("fruit-list");
const addBtn=document.getElementById("add-btn");
addBtn.addEventListener("click",addFruit);
function renderFruits (){
    list.innerHTML="";
    
    for (const item of fruits){
        
        const li =document.createElement('li');
        li.textContent=item;
        list.appendChild(li);
    }
    console.log("renderd");
}

function addFruit (event){
    let newitem=valueBox.value;
    fruits.push(newitem);
    valueBox.value="";
    renderFruits();
}
