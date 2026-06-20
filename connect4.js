var playerRed = "R";
var playerYellow = "Y";
var currPlayer = playerRed; // Red player se start hoga

var gameOver = false;
var board;

var rows = 6;
var columns = 7;
var currColumns = []; // Yeh track karega ki har column mein next empty slot kahan hai

// Jab page load hoga tab board set karega
window.onload = function() {
    setGame();
}

function setGame() {
    board = [];
    currColumns = [5, 5, 5, 5, 5, 5, 5]; // Shuru mein har column ki sabse bottom row 5 hoti hai

    for (let r = 0; r < rows; r++) {
        let row = [];
        for (let c = 0; c < columns; c++) {
            // JS array mein empty space add kiya
            row.push(' ');
            
            // HTML mein circle (tile) banaya
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            tile.classList.add("tile");
            tile.addEventListener("click", setPiece);
            document.getElementById("board").append(tile);
        }
        board.push(row);
    }
}

function setPiece() {
    if (gameOver) {
        return; // Agar game over ho gaya toh kuch mat karo
    }

    // Jis tile par click hua hai, uska row aur col nikalo
    let coords = this.id.split("-");
    let r = parseInt(coords[0]);
    let c = parseInt(coords[1]);

    // Gravity effect: Find out which row the chip should actually drop to
    r = currColumns[c]; 

    if (r < 0) { // Agar wo column pura bhar gaya hai toh kuch mat karo
        return;
    }

    board[r][c] = currPlayer; // Array update kiya
    let tile = document.getElementById(r.toString() + "-" + c.toString());
    
    // UI update kiya
    if (currPlayer == playerRed) {
        tile.classList.add("red-piece");
        currPlayer = playerYellow; // Turn change ki
    }
    else {
        tile.classList.add("yellow-piece");
        currPlayer = playerRed; // Turn change ki
    }

    r -= 1; // Us column ka height ek upar shift kar diya
    currColumns[c] = r;

    checkWinner();
}

function checkWinner() {
     // Horizontal check
     for (let r = 0; r < rows; r++) {
         for (let c = 0; c < columns - 3; c++){
            if (board[r][c] != ' ') {
                if (board[r][c] == board[r][c+1] && board[r][c+1] == board[r][c+2] && board[r][c+2] == board[r][c+3]) {
                    setWinner(r, c);
                    return;
                }
            }
         }
    }

    // Vertical check
    for (let c = 0; c < columns; c++) {
        for (let r = 0; r < rows - 3; r++) {
            if (board[r][c] != ' ') {
                if (board[r][c] == board[r+1][c] && board[r+1][c] == board[r+2][c] && board[r+2][c] == board[r+3][c]) {
                    setWinner(r, c);
                    return;
                }
            }
        }
    }

    // Anti-Diagonal check (\)
    for (let r = 0; r < rows - 3; r++) {
        for (let c = 0; c < columns - 3; c++) {
            if (board[r][c] != ' ') {
                if (board[r][c] == board[r+1][c+1] && board[r+1][c+1] == board[r+2][c+2] && board[r+2][c+2] == board[r+3][c+3]) {
                    setWinner(r, c);
                    return;
                }
            }
        }
    }

    // Diagonal check (/)
    for (let r = 3; r < rows; r++) {
        for (let c = 0; c < columns - 3; c++) {
            if (board[r][c] != ' ') {
                if (board[r][c] == board[r-1][c+1] && board[r-1][c+1] == board[r-2][c+2] && board[r-2][c+2] == board[r-3][c+3]) {
                    setWinner(r, c);
                    return;
                }
            }
        }
    }
}

function setWinner(r, c) {
    let winner = document.getElementById("winner");
    if (board[r][c] == playerRed) {
        winner.innerText = "Red Wins!";             
    } else {
        winner.innerText = "Yellow Wins!";
    }
    gameOver = true;
}