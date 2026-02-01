let boxes = document.querySelectorAll(".box")
let reset= document.querySelector("#reset-btn")
let newGamebtn = document.querySelector(".new-game")
let msgContainer =document.querySelector(".game-over")
let winnerMsg = document.querySelector("#winner-msg")

let turnOfO = true
let count = 0

let winningPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const resetGame = ()=>{
  turnOfO = true
  count = 0
  enableBoxes()
  msgContainer.classList.add("hide")
  reset.classList.remove("hide")  
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        box.innerText= turnOfO ? "O" : "X"
        turnOfO = !turnOfO
        box.disabled = true //disabling btn so its value cannot be change once opytion is chosen
        count = count++
        checkWinner()
    })
})

// This functions disables all boxes once winner is decided
const disableBoxes = ()=>{
    for (let box of boxes){
        box.disabled = true
    }
}

const enableBoxes = ()=>{
    for (let box of boxes){
        box.disabled = false
        box.innerText = ""
    }
}

const showWinner = (winner)=>{
    disableBoxes()
    winnerMsg.innerText = `Congratulations Winner is ${winner}`
    msgContainer.classList.remove("hide")
    reset.classList.add("hide")
}

const drawCondition = () =>{
    disableBoxes();
    winnerMsg.innerText = `It's a draw! No one wins` 
    msgContainer.classList.remove("hide") 
    reset.classList.add("hide") 
}

const checkWinner = ()=>{
    for (let pattern of winningPatterns){
        
        let pos1Val = boxes[pattern[0]].innerText
        let pos2Val = boxes[pattern[1]].innerText
        let pos3Val = boxes[pattern[2]].innerText

        if(pos1Val != "" && pos2Val !="" && pos3Val !=""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log(`Winner is ${pos1Val}`);
                showWinner(pos1Val)
                return
            }
        }
    }

    if (count === 9) {
        drawCondition();
    }
}

newGamebtn.addEventListener("click",resetGame)
reset.addEventListener("click",resetGame)