document.addEventListener('DOMContentLoaded', () => {
    const numbersContainer = document.getElementById('numbers-container');
    const dropZone = document.getElementById('drop-zone');
    const attemptsLeftSpan = document.getElementById('attempts-left');
    const restartBtn = document.getElementById('restart-btn');
    const dropZonePrompt = document.getElementById('drop-zone-prompt');

    let secretNumber;
    let attemptsLeft;
    let isGameOver;

    function initGame() {
        secretNumber = Math.floor(Math.random() * 10) + 1;
        console.log(`El número secreto es: ${secretNumber}`);

        attemptsLeft = 3;
        isGameOver = false;

        attemptsLeftSpan.textContent = attemptsLeft;
        dropZone.classList.remove('success', 'failure');
        dropZone.innerHTML = '<p id="drop-zone-prompt">Arrastra un número aquí</p>';
        restartBtn.classList.add('hidden');

        numbersContainer.innerHTML = '';
        for (let i = 1; i <= 10; i++) {
            const numberEl = document.createElement('div');
            numberEl.classList.add('number-item');
            numberEl.textContent = i;
            numberEl.setAttribute('draggable', 'true');
            numberEl.dataset.number = i;
            numbersContainer.appendChild(numberEl);
        }

        addDragAndDropListeners();
    }
    function addDragAndDropListeners() {
        const numbers = document.querySelectorAll('.number-item');
        
        numbers.forEach(number => {
            number.addEventListener('dragstart', handleDragStart);
            number.addEventListener('dragend', handleDragEnd);
        });

        dropZone.addEventListener('dragover', handleDragOver);
        dropZone.addEventListener('dragleave', handleDragLeave);
        dropZone.addEventListener('drop', handleDrop);
    }
    
    function handleDragStart(e) {
        if (isGameOver) return;
        e.dataTransfer.setData('text/plain', e.target.dataset.number);
        setTimeout(() => e.target.classList.add('dragging'), 0);
    }

    function handleDragEnd(e) {
        e.target.classList.remove('dragging');
    }

    function handleDragOver(e) {
        e.preventDefault();
        if (isGameOver) return;
        dropZone.classList.add('drag-over');
    }

    function handleDragLeave() {
        dropZone.classList.remove('drag-over');
    }

    function handleDrop(e) {
        e.preventDefault();
        if (isGameOver) return;

        dropZone.classList.remove('drag-over');
        
        const guessedNumber = parseInt(e.dataTransfer.getData('text/plain'));
        const draggedElement = document.querySelector(`.number-item[data-number='${guessedNumber}']`);

        draggedElement.classList.add('guessed');

        if (guessedNumber === secretNumber) {
            handleWin(guessedNumber);
        } else {
            handleFailure(guessedNumber);
        }
    }

    function handleWin(number) {
        isGameOver = true;
        dropZone.innerHTML = `<h1>${number}</h1>¡Correcto! ¡Has ganado!`;
        dropZone.classList.add('success');
        restartBtn.classList.remove('hidden');
    }

   function handleFailure(guessedNumber) {
    attemptsLeft--;
    attemptsLeftSpan.textContent = attemptsLeft;

    if (attemptsLeft === 0) {
        isGameOver = true;
        
        dropZone.innerHTML = `¡Perdiste! El número era&nbsp;<strong>${secretNumber}</strong>`;
        
        document.querySelectorAll('.number-item:not(.guessed)').forEach(el => el.setAttribute('draggable', 'false'));
        restartBtn.classList.remove('hidden');
    } else {
        let hint = '';
        if (guessedNumber < secretNumber) {
            hint = 'Mi número es <strong>mayor</strong>';
        } else {
            hint = 'Mi número es <strong>menor</strong>';
        }
        
        dropZone.innerHTML = `¡Incorrecto! <br> ${hint}`;
        dropZone.classList.add('failure');

        setTimeout(() => {
            dropZone.classList.remove('failure');
            dropZone.innerHTML = '<p id="drop-zone-prompt">Arrastra otro número</p>';
        }, 2000); 
    }
}
    restartBtn.addEventListener('click', initGame);

    initGame();
});