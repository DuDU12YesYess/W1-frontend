let user={
    name: "Sok",
    role:"Student"
}

const stuName=document.getElementById("user-name");
const stuRole=document.getElementById("user-role");
const promoteBtn=document.getElementById("promote-btn");
promoteBtn.addEventListener("click", promote);

function promote(event){
    user.role="Admin";
    stuRole.textContent=user.role;
    stuName.textContent=user.name;
    console.log("promoted");
}