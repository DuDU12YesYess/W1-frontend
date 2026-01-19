let fruits = ["Apple","Banana","Orange","Mango"];

const list = document.getElementById("fruit-list");
function renderFruits (event){
    list.innerHTML="";
    for (const item of fruits){
        const li =document.createElement('li');
        li.textContent=item;
        list.appendChild(li);
    }
    console.log("renderd");
}
renderFruits();