

let tasks = [
    {title :"Do Homework", isUrgent:true},
    {title : "Wash Dishes", isUrgent:false}
];

const container=document.getElementById("tasks-container");

function renderTasks(){
    for (let i of tasks){
        const div=document.createElement("div");
        div.textContent=i.title;
        if (i.isUrgent){
            div.style.color="red";
        }else{
            div.style.color="black";
        }
        container.appendChild(div);
    }
}
renderTasks();

