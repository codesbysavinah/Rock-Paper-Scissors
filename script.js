let wins = 0;
let losses = 0;
let draws = 0;

const winsScore = document.querySelector('#winsScore');
const lossesScore = document.querySelector('#lossesScore');
const drawsScore = document.querySelector('#drawsScore');
const pickMessage = document.querySelector('#pickMessage');

const playerPickDisplay = document.querySelector('#playerPickDisplay');
const computerPickDisplay = document.querySelector('#computerPickDisplay');
const conclusionMessageContainer = document.querySelector('#conclusionMessageContainer');

let displayPlayerMove = '';
let displayComputerMove = '';

let isWin = false;
let isLoss = false;
let isDraw = false;

function playGameDraw() {
    drawsScore.innerHTML = `Draws <span style="font-weight: 600;">${draws}<span>`;
    isDraw = true;
}

function playGameLoss() {
    lossesScore.innerHTML = `Losses <span style="font-weight: 600;">${losses}<span>`;
    isLoss = true;
}

function playGameWin() {
    winsScore.innerHTML = `Wins <span style="font-weight: 600;">${wins}<span>`;
    isWin = true;
}

function playGame(playerMove) {

    const computerMove1 = computerMove();

    if (playerMove === 'rock') {

        displayPlayerMove = './images/rock.png';

        if (computerMove1 === 'rock') {
            draws++;
            displayComputerMove = './images/rock.png';
            playGameDraw();

        } else if (computerMove1 === 'paper') {
            losses++;
            displayComputerMove = './images/paper.png';
            playGameLoss();

        } else if (computerMove1 === 'scissors') {
            wins++;
            displayComputerMove = './images/scissors.png';
            playGameWin();
        }

    } else if (playerMove === 'paper') {

        displayPlayerMove = './images/paper.png';
        if (computerMove1 === 'paper') {
            draws++;
            displayComputerMove = './images/paper.png';
            playGameDraw();
        } else if (computerMove1 === 'scissors') {
            losses++;
            displayComputerMove = './images/scissors.png';
            playGameLoss();
        } else if (computerMove1 === 'rock') {
            wins++;
            displayComputerMove = './images/rock.png';
            playGameWin();
        }

    } else if (playerMove === 'scissors') {

        displayPlayerMove = './images/scissors.png';
        if (computerMove1 === 'scissors') {
            draws++;
            displayComputerMove = './images/scissors.png';
            playGameDraw();
        } else if (computerMove1 === 'rock') {
            losses++;
            displayComputerMove = './images/rock.png';
            playGameLoss();
        } else if (computerMove1 === 'paper') {
            wins++;
            displayComputerMove = './images/paper.png';
            playGameWin();
        }
    }

    playerPickDisplay.innerHTML = `<img class="image-pick" src="
    
    ${displayPlayerMove}">`

    computerPickDisplay.innerHTML = `<img class="image-pick" src="
    
    ${displayComputerMove}">`

    displayConclusionMessage()
}

function displayConclusionMessage() {

    if (isDraw) {
        conclusionMessageContainer.innerHTML = `
        <div class="conclusion-message gray">
            <p>Draw</p>
        </div>`

    } else if (isLoss) {
        conclusionMessageContainer.innerHTML = `
        <div class="conclusion-message red">
            <p>You lose</p>
        </div>`

    } else if (isWin) {
        conclusionMessageContainer.innerHTML = `
        <div class="conclusion-message green">
            <p>You win</p>
        </div>`
    }
    isWin = false;
    isLoss = false;
    isDraw = false;
}

function computerMove() {
    const computerMove = Math.random();

    if (computerMove >= 0 && computerMove <= 1 / 3) {
        return 'rock';
    } else if (computerMove > 1 / 3 && computerMove <= 2 / 3) {
        return 'scissors';
    } else if (computerMove > 2 / 3 && computerMove <= 1)
        return 'paper'
}

function resetScore() {

    conclusionMessageContainer.innerHTML = `
        <div class="conclusion-message yellow">
            <p>Score reset</p>
        </div>`

    wins = 0;
    losses = 0;
    draws = 0;

    winsScore.innerHTML = `Wins <span style="font-weight: 600;">${wins}<span>`;
    lossesScore.innerHTML = `Losses <span style="font-weight: 600;">${losses}<span>`;
    drawsScore.innerHTML = `Draws <span style="font-weight: 600;">${draws}<span>`;
}

