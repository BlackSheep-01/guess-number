'use strict';

let myNumber= Math.trunc(Math.random()*50)+1;   
// document.querySelector(".number").textContent= myNumber;

let score= 20;

let highscore= 0;

const checkButton= document.querySelector(".check");

checkButton.addEventListener("click", function(){
    const guess= Number(document.querySelector(".guess").value);
    if(! guess){
        document.querySelector(".message").textContent= "No number!";
    }
    else if (guess === myNumber) {
        document.querySelector(".number").textContent = myNumber;
        document.querySelector(".message").textContent = "🎉 Correct guess, You won!";
        document.querySelector("body").style.backgroundColor= "#60b347";
        document.querySelector(".number").style.width= "30rem";
        if(score > highscore){
            highscore= score;
            document.querySelector(".highscore").textContent= highscore;
        }
        checkButton.style.display= "none";
    } 
    else if (guess !== myNumber) {
        if(score > 1){
            let msg="";
            if(guess > myNumber)
                msg= "Too high..";
            else
                msg= "Too low..";
            document.querySelector(".message").textContent = "❌ Wrong guess. " + msg;
            score--;
            document.querySelector(".score").textContent = score;
            document.querySelector("body").style.backgroundColor = "orange";
        }
        else{
            document.querySelector(".message").textContent = "😞 You lost the game";
            document.querySelector(".score").textContent = 0;
            document.querySelector("body").style.backgroundColor = "red";
            checkButton.style.display = "none";
        }    
    } 
   
});


const restartButton= document.querySelector(".again");

restartButton.addEventListener("click", function(){
    myNumber = Math.trunc(Math.random() * 50) + 1;
    document.querySelector(".number").textContent = "?";
    score= 20;
    document.querySelector(".score").textContent = score;
    document.querySelector(".guess").value = null;
    document.querySelector(".message").textContent = "Start guessing...";
    document.querySelector("body").style.backgroundColor = "#222";
    document.querySelector(".number").style.width = "15rem";
    checkButton.style.display = "inline-block";
});