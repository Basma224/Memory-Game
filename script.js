//creating the symbols
const gameBoard = document.getElementById("gameBoard");
const movesCounter = document.getElementById("moves");
const restartBtn = document.getElementById("restartBtn");
const winModal = document.getElementById("winModal");
const finalMoves = document.getElementById("finalMoves");
const playAgain = document.getElementById("playAgain");

playAgain.addEventListener("click", restartGame);
restartBtn.addEventListener("click", restartGame);

gameBoard.innerHTML = "";

const symbols = [
    "🍕",
    "🍔",
    "🍟",
    "🌭",
    "🍩",
    "🍎",
    "🍉",
    "🍇"
];
let firstCard = null;
let secondCard = null;
let lockBoard = false; //user can click
let moves = 0;
let matchedPairs = 0;


// make it pairs
const cards = [...symbols, ...symbols];

createBoard();

function createBoard() {

    //shuffle cards
    cards.sort(() => Math.random() - 0.5);

    //display the cards
    cards.forEach(symbol => {

        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.innerHTML = `<span>${symbol}</span>`;

        card.addEventListener("click", flipCard);

        gameBoard.appendChild(card);

    });

}
function flipCard() {


    if (lockBoard) {
        return;
    }

    if (this.classList.contains("matched")){
        return;
    }

    if (this === firstCard) {
        return;
    }

    this.classList.add("open");

    if (firstCard === null) {
        firstCard = this;
    } else {
        secondCard = this;
        lockBoard = true; //ignore clicks untill comparison is finished

        
        updateMoves();
        compareCards();
    }

}
function compareCards() {
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {

        matchedPairs++;

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");


        firstCard = null;
        secondCard = null;
        lockBoard = false;

        checkWin();

    } else {

        let card1 = firstCard;
        let card2 = secondCard;

        setTimeout(() => {
            card1.classList.remove("open");
            card2.classList.remove("open");

            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }, 1000)


        // alert("Not match")
    }

}
function updateMoves() {
    moves++;
    movesCounter.textContent = moves;
}
function restartGame() {
    moves = 0;
    matchedPairs = 0;
    
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    movesCounter.textContent = moves;

    gameBoard.innerHTML = "";
    winModal.style.display = "none";

    createBoard();
}
function checkWin() {

    if (matchedPairs === 8) {
        finalMoves.textContent = moves;
        winModal.style.display = "flex";
    }
}

