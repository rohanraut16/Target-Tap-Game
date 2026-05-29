let timerValue=document.querySelector('.timerValue')
let targetValue=document.querySelector('.targetValue')
let scoreValue=document.querySelector('.scoreValue')
let numberContainer=document.querySelector('.numberContainer')
let numberOfCircle=window.innerWidth <= 768 ? 20 : 60;
let target;
let timer=20;
let Interval;


resetGame();

function resetGame(){
    generateNumbers();
     generateTarget();
     resetTimer();
     startTimer();
     scoreValue.innerText=0;
}


function resetTimer(){
    timer=20;
    timerValue.innerText=timer
}


function startTimer(){
    clearInterval(Interval);
    
    Interval=setInterval(()=>{
        if(timer<=0){
            clearInterval(Interval);
            numberContainer.innerHTML=
            `<div class="restart"> Game Over !
            <button onclick=resetGame()>
                    Restart
            </button>`
            return;

        }
        timer--;
        timerValue.innerText=timer
},1000)
}



function generateTarget(){
    target=Math.ceil(Math.random()*10)
    targetValue.innerText=target
}

 

function generateNumbers(){
    numberContainer.innerHTML='';
    for(let i=1;i<=numberOfCircle;i++){
        let div=document.createElement('div')
        div.className='circle'
        let number=Math.ceil(Math.random()*10)
        div.innerText=number;
       

        numberContainer.append(div)
    }
}


numberContainer.addEventListener('click',function(event){
    let number=Number(event.target.innerText)
   if(number===target){
    let sv=Number(scoreValue.innerText)
    sv+=10;
    scoreValue.innerText=sv;
   }
   generateTarget();
   generateNumbers();
})