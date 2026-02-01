let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;
let highScore=0;


let btns=["yellow","green","blue","orange"];


let h3=document.querySelector("h3");
let h4=document.querySelector("h4");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
        h4.innerText="";
        levelup();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },220);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },220);
}



function levelup(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    //high score
    
    let randIdx=Math.floor(Math.random()*3);
    console.log(randIdx);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);

    gameFlash(randBtn);
}

function checkColor(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h3.innerHTML=`Game over! Your score was <b>${level}.</b> </br> Press any key to start.`;
         document.querySelector("body").style.backgroundColor="red";

         if(highScore<level){
        highScore=level;
        console.log(`hight score ${highScore}`)
        h4.innerHTML=`Congratulation! You creat new High Score ${highScore}`;
    }else if(highScore==level){
        h4.innerHTML=`Congratulation You Equalize the high Score ${highScore};`
    }else{
        h4.innerHTML=`High Score is ${highScore}`;
    }
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkColor(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}