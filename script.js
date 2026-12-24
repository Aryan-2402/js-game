function getComputerChoice(){
    let num = Math.floor(Math.random()*3);
    // this returns 0,1,2
    if(num==0){
        return "rock";
    }else if(num==1){
        return "paper";
    }else{
        return "scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("Choose rock, paper or scissors : ");
    return choice;
}

let humanScore=0;
let computerScore=0;




