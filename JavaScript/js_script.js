const container = document.getElementById("fizzbuzz-container");

function clearAll() {
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
}

function generate() {
    const start = parseInt(document.getElementById("start").value);
    const end   = parseInt(document.getElementById("end").value);
    const fizz  = parseInt(document.getElementById("fizz").value);
    const buzz  = parseInt(document.getElementById("buzz").value);
    const message = document.getElementById("message");
    message.innerText = "";

    if (isNaN(start) || isNaN(end) || isNaN(fizz) || isNaN(buzz)) {
        message.innerText = "Please fill in all four boxes.";
        return;
    }

    if (fizz <= 0 || buzz <= 0) {
        message.innerText = "Fizz and Buzz must be bigger than 0.";
        return;
    }
    if (start > end) {
        message.innerText = "Start must be smaller than End.";
        return;
    }
    if (end - start > 1000) {
        message.innerText = "Please choose a range of 1000 numbers or fewer.";
        return;
    }

        clearAll();
    for (let i = start; i <= end; i++) {
        const div = document.createElement("div");
        div.id = "myid" + i;

        if (i % fizz === 0 && i % buzz === 0) {
            div.innerText = "FizzBuzz";
            div.classList.add("fizzbuzz");
        } else if (i % fizz === 0) {
            div.innerText = "Fizz";
            div.classList.add("fizz");
        } else if (i % buzz === 0) {
            div.innerText = "Buzz";
            div.classList.add("buzz");
        } else {
            div.innerText = i;
            div.classList.add("number");
        }

        container.appendChild(div);
    }
}
document.getElementById("generate").addEventListener("click", generate);
document.getElementById("clear").addEventListener("click", clearAll);

generate();

let current = 0;
let gameEnd = 0;
let gameFizz = 3;
let gameBuzz = 5;
let lives = 3;
let score = 0;
let correctAnswer = "";
let walking = false;

function answerFor(n, fizz, buzz) {
    if (n % fizz === 0 && n % buzz === 0) {
        return "FizzBuzz";
    } else if (n % fizz === 0) {
        return "Fizz";
    } else if (n % buzz === 0) {
        return "Buzz";
    } else {
        return String(n);
    }
}

function showFork() {
    document.getElementById("number").innerText = current;

    correctAnswer = answerFor(current, gameFizz, gameBuzz);

    const options = ["Fizz", "Buzz", "FizzBuzz", String(current)];
    const wrongOptions = options.filter(option => option !== correctAnswer);
    const wrongAnswer = wrongOptions[Math.floor(Math.random() * wrongOptions.length)];

    if (Math.random() < 0.5) {
        document.getElementById("left-label").innerText = correctAnswer;
        document.getElementById("right-label").innerText = wrongAnswer;
    } else {
        document.getElementById("left-label").innerText = wrongAnswer;
        document.getElementById("right-label").innerText = correctAnswer;
    }
}

function startGame() {
    lives = 3;
    score = 0;
    current  = parseInt(document.getElementById("start").value);
    gameEnd  = parseInt(document.getElementById("end").value);
    gameFizz = parseInt(document.getElementById("fizz").value);
    gameBuzz = parseInt(document.getElementById("buzz").value);

    if (isNaN(current) || isNaN(gameEnd) || isNaN(gameFizz) || isNaN(gameBuzz)
        || gameFizz <= 0 || gameBuzz <= 0 || current > gameEnd) {
        document.getElementById("status").innerText = "Please check the four boxes above.";
        return;
    }

    document.getElementById("status").innerText = "Lives: 3 · Score: 0";
    showFork();
}

function endGame(text) {
    correctAnswer = "";
    document.getElementById("number").innerText = "🍂";
    document.getElementById("left-label").innerText = "";
    document.getElementById("right-label").innerText = "";
    document.getElementById("status").innerText = text;
}

function walk(side) {
    if (correctAnswer === "" || walking) {
        return;
    }
    walking = true;

    const traveler = document.getElementById("traveler");
    let chosenAnswer;

    if (side === "left") {
        traveler.classList.add("walk-left");
        chosenAnswer = document.getElementById("left-label").innerText;
    } else {
        traveler.classList.add("walk-right");
        chosenAnswer = document.getElementById("right-label").innerText;
    }

    if (chosenAnswer === correctAnswer) {
        score = score + 1;
    } else {
        lives = lives - 1;
    }

    document.getElementById("status").innerText = "Lives: " + lives + " · Score: " + score;

    setTimeout(function () {
        traveler.style.transition = "none";
        traveler.classList.remove("walk-left", "walk-right");
        traveler.offsetHeight;
        traveler.style.transition = "";
        walking = false;
        current = current + 1;

        if (lives === 0) {
            endGame("You took the road more travelled by 💀. Final score: " + score);
        } else if (current > gameEnd) {
            endGame("You took the road less traveled by, and that has made ALL the difference. Final score: " + score);
        } else {
            showFork();
        }
    }, 1000);
}

document.getElementById("start-game").addEventListener("click", startGame);

document.querySelector(".left-road").addEventListener("click", function () {
    walk("left");
});

document.querySelector(".right-road").addEventListener("click", function () {
    walk("right");
});