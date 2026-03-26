const BOARD_SIZE = 15;
let board = [];
let currentPlayer = 'black';
let gameActive = true;
let lastMoveElement = null;

const boardElement = document.getElementById('board');
const statusText = document.getElementById('status-text');
const turnIndicator = document.getElementById('turn-indicator');
const resetBtn = document.getElementById('reset-btn');

function initGame() {
    board = Array(BOARD_SIZE).fill().map(() => Array(BOARD_SIZE).fill(null));
    currentPlayer = 'black';
    gameActive = true;
    lastMoveElement = null;
    
    boardElement.innerHTML = '';
    boardElement.classList.remove('game-over');
    updateStatus();

    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            
            if (r === 0) cell.classList.add('top');
            if (r === BOARD_SIZE - 1) cell.classList.add('bottom');
            if (c === 0) cell.classList.add('left');
            if (c === BOARD_SIZE - 1) cell.classList.add('right');
            
            // Tengen and other star points layout for 15x15 board
            if ((r === 3 || r === 11 || r === 7) && (c === 3 || c === 11 || c === 7)) {
                const star = document.createElement('div');
                star.classList.add('star');
                cell.appendChild(star);
            }

            cell.dataset.row = r;
            cell.dataset.col = c;
            
            cell.addEventListener('click', () => handleCellClick(r, c, cell));
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(r, c, cellElement) {
    if (!gameActive || board[r][c] !== null) return;

    // Place the piece
    board[r][c] = currentPlayer;
    
    const piece = document.createElement('div');
    piece.classList.add('piece', currentPlayer);
    
    if (lastMoveElement) {
        lastMoveElement.classList.remove('last-move');
    }
    piece.classList.add('last-move');
    lastMoveElement = piece;
    
    cellElement.appendChild(piece);

    // Check for a win
    if (checkWin(r, c, currentPlayer)) {
        gameActive = false;
        statusText.innerHTML = `<span style="color: ${currentPlayer === 'black' ? '#fff' : '#fbbf24'}">${currentPlayer === 'black' ? '黑子' : '白子'} 獲勝！ 🎉</span>`;
        turnIndicator.style.display = 'none';
        boardElement.classList.add('game-over');
        return;
    }

    // Next player's turn
    currentPlayer = currentPlayer === 'black' ? 'white' : 'black';
    updateStatus();
}

function updateStatus() {
    turnIndicator.style.display = 'inline-block';
    turnIndicator.className = 'turn-indicator ' + currentPlayer;
    statusText.textContent = `現在輪到：${currentPlayer === 'black' ? '黑子' : '白子'}`;
}

function checkWin(row, col, player) {
    const directions = [
        [1, 0], [0, 1], [1, 1], [1, -1]
    ];

    for (let [dr, dc] of directions) {
        let count = 1;
        
        // Count in positive direction
        let r = row + dr;
        let c = col + dc;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
            count++;
            r += dr;
            c += dc;
        }
        
        // Count in negative direction
        r = row - dr;
        c = col - dc;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
            count++;
            r -= dr;
            c -= dc;
        }
        
        if (count >= 5) return true;
    }
    return false;
}

resetBtn.addEventListener('click', initGame);

// Initialize on load
initGame();
