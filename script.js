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





function playGame(){

    let humanScore=0;
let computerScore=0;

function playRound(humanChoice,computerChoice){
    humanChoice = humanChoice.toLowerCase();
    if(humanChoice=="rock"){
        if(computerChoice=="rock"){
            console.log("Tie!");
        }else if(computerChoice=="paper"){
            console.log("You lose! paper beats rock");
            computerScore++;
        }else{
            console.log("You win! rock beats scissors");
            humanScore++;
        }
    }else if(humanChoice=="paper"){
        if(computerChoice=="rock"){
            console.log("You win! paper beats rock");
            humanScore++;
        }else if(computerChoice=="paper"){
            console.log("Tie!")
        }else{
            console.log("You lose ! paper loses to scissors");
            computerScore++;
        }
    }else{
        if(computerChoice=="rock"){
            console.log("You lose! rock beats scissors");
            computerScore++;
        }else if(computerChoice=="paper"){
            console.log("You win! scissors beats paper");
            humanScore++;

        }else{
            console.log("Tie!");
        }
    }

}



    for(let i =0;i<5;i++){
        const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
    }

    console.log("Results : ");
    console.log("Human : " + humanScore );
    console.log("Computer :  "+computerScore);

    if(computerScore>humanScore){
        console.log("You lose!");
    }else if(computerScore==humanScore){
        console.log("Game tied");
    }else{
        console.log("You won!");
    }
}

playGame();

