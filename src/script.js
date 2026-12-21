const ROWS = 9;
const COLS = 9;
const MINES = 10;

const boardEl = document.getElementById('board');
let board = [];

function createEmptyBoard(rows, cols) {
    const b = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            row.push({ mine: false, revealed: false, flagged: false, count: 0 });
        }
        b.push(row);
    }
    return b;
}

function render() {
    boardEl.innerHTML = '';
    boardEl.style.setProperty('--cols', COLS);

    for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
            const cell = board[i][j];
            const el = document.createElement('div');
            el.className = 'cell';
            el.dataset.row = i;
            el.dataset.col = j;

            if (cell.revealed) {
                el.classList.add('revealed');
                if (cell.mine) el.textContent = '💣';
                else if (cell.count > 0) el.textContent = cell.count;
            } else if (cell.flagged) {
                el.textContent = '🚩';
            }
            boardEl.appendChild(el);
        }
    }
}

board = createEmptyBoard(ROWS, COLS);
render();