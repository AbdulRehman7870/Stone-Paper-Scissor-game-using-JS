let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");

const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock" , "paper" , "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];

};

const drawGame = () =>{
    console.log("Game Was Draw");
    msg.innerText = "ItS a dr@w ! Try Again";
    msg.style.backgroundColor = "#0B3954";
};


const showWinner = (userWin , userChoice , compChoice) =>{
    if(userWin)
    {
        userScore++;
        userScorepara.innerText= userScore;
        console.log("You Won");
        msg.innerText = `You W0n! Your ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor = "green";
    }
    else
        {
            compScore++;
            compScorepara.innerText= compScore;
            console.log("You Lost");
            msg.innerText = `You l0st! ${compChoice} beats your ${userChoice}`;
            msg.style.backgroundColor = "red";
    }
};



const playGame = (userChoice) => {
    console.log("user-choice = ", userChoice);
    const compChoice = genCompChoice();
    console.log("Computer choice = ",compChoice)

    if(userChoice === compChoice)
    {
        drawGame();
        // return;
    }
    else{
    let userWin = true;

    if (userChoice === "rock")
    {
        userWin  = compChoice === "paper" ? false : true;
    }
    else if(userChoice === "paper"){
        userWin = compChoice === "scissor" ? false : true;
    }
    else
    {
        userWin = compChoice === "rock" ? false : true;
    }
    
    showWinner(userWin , userChoice , compChoice);
    }
};


choices.forEach ((choice) =>{
    // console.log(choice); 
    choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});