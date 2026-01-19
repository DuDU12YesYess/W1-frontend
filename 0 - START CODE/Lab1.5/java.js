let isLightOn=true;
const turnLight= document.getElementById("room");
const lightBtn=document.getElementById("switch-btn");
lightBtn.addEventListener("click",changeLight);
lightBtn.addEventListener("click",switching);

function switching (event){
    isLightOn=!isLightOn;
}

function changeLight(event){
    if (!isLightOn){
        turnLight.style.backgroundColor="black";
    }else{
        turnLight.style.backgroundColor="white";
    }
    
    console.log("lights changed");
}