document.addEventListener('DOMContentLoaded', () => {
    const endGame = document.getElementById('end-game');
    const currentPlayerElement = document.getElementById('current-player');
    const winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
    ];

    const boxes = document.querySelectorAll('.box');
    let currentPlayer = 'O';
    let gameActive = true;
    currentPlayerElement.innerText = currentPlayer;

    const checkWin = () => {
        const currentClass = currentPlayer === 'X' ? 'cross' : 'circle';

        const hasWon = winConditions.some(combination =>
            combination.every(index => boxes[index].classList.contains(currentClass))
        );

        if (hasWon) {
            gameActive = false;
            const winner = currentPlayer;
            setTimeout(() => {
                alert(`Vyhrál hráč ${winner}!`);
            }, 50);
            return true;
        }

        const isDraw = [...boxes].every(box =>
            box.classList.contains('cross') || box.classList.contains('circle')
        );

        if (isDraw) {
            gameActive = false;
            setTimeout(() => {
                alert('Remíza!');
            }, 50);
            return true;
        }

        return false;
    };

    boxes.forEach(box => {
        box.addEventListener('click', () => {
            if (!gameActive || box.classList.contains('cross') || box.classList.contains('circle')) return;

            box.classList.add(currentPlayer === 'X' ? 'cross' : 'circle');

            if (checkWin()) return;

            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            currentPlayerElement.innerText = currentPlayer;
        });
    });

    endGame.addEventListener('click', () => {
        currentPlayer = 'X';
        currentPlayerElement.innerText = currentPlayer;
        gameActive = true;
        boxes.forEach(box => {
            box.classList.remove('cross', 'circle');
        });
    });

    window.addEventListener('keydown', e => {});
});