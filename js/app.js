/*-------------------------------- Constants --------------------------------*/
const winningCombos = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]


/*---------------------------- Variables (state) ----------------------------*/
let board
let turn
let winner
let tie


/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr')
const messageEl = document.querySelector('#message')
const resetBtnEl = document.querySelector('#reset')


/*-------------------------------- Functions --------------------------------*/
function init() {
    board = ['', '', '',
        '', '', '',
        '', '', '']
    turn = "X"
    winner = false
    tie = false
    squareEls.forEach((sqr) => {
        sqr.style.backgroundColor = ""
    })
    render()

}

function render() {
    updateBoard()
    updateMessage()
}

function updateBoard() {
    board.forEach((value, index) => {
        squareEls[index].textContent = value
    })
}

function updateMessage() {
    if (winner === false && tie === false) {
        messageEl.textContent = "It is " + turn + "'s turn"
    }
    else if (winner === false && tie === true) {
        messageEl.textContent = "It's a tie!"
    }
    else {
        messageEl.innerHTML = "CONGRATULATIONS " + turn + "<br>YOU WON!!!"
    }
}

function handleClick(event) {
    const squareIndex = event.target.id
    if ((board[squareIndex] === "X" || board[squareIndex] === "O") || winner === true) {
        return
    }
    placePiece(squareIndex)
    checkForWinner()
    checkForTie()
    switchPlayerTurn()
    render()
}

function placePiece(index) {
    board[index] = turn
}

function checkForWinner() {
    winningCombos.forEach((winComb) => {
        if (board[winComb[0]] !== "" && board[winComb[0]] === board[winComb[1]] && board[winComb[0]] === board[winComb[2]]) {
            winner = true
            squareEls[winComb[0]].style.backgroundColor = "rgba(68, 231, 243, 0.699)"
            squareEls[winComb[1]].style.backgroundColor = "rgba(68, 231, 243, 0.699)"
            squareEls[winComb[2]].style.backgroundColor = "rgba(68, 231, 243, 0.699)"
        }
    })
}

function checkForTie() {
    if (winner) {
        return
    }
    const isSqrEmpty = board.some(function (sqr) {
        if (sqr === "") {
            return true
        }
    })
    if (isSqrEmpty) {
        tie = false
    }
    else {
        tie = true
    }
}

function switchPlayerTurn() {
    if (winner) {
        return
    }
    else {
        if (turn === "X") {
            turn = "O"
        }
        else {
            turn = "X"
        }
    }

}


/*----------------------------- Event Listeners -----------------------------*/
window.addEventListener('load', init)

squareEls.forEach((sqr) => {
    sqr.addEventListener('click', handleClick)
})

resetBtnEl.addEventListener('click', init)
