let items =["Book", "Pen", "Pencil", "Paper","Backpack"];
const search=document.getElementById("search-input");
const list=document.getElementById("items-list");
search.addEventListener("input", () => {
    render(search.value);
});

function render(filterText){
    list.innerHTML = "";
    let found=false;
    for (let item of items){
        if (filterText==item){
            found=true;
            const li=document.createElement("li");
            li.textContent=item;
            list.appendChild(li);
        }
    }
    if (!found){
        console.log("Not found");
    }
}
