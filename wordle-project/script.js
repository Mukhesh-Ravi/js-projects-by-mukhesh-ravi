function getRandomWord() {
    let number = Math.floor(Math.random() * words.length);
    return words[number].toLowerCase();
}

let answer = getRandomWord();

console.log(answer);

let input = document.getElementById("guess");
let button = document.getElementById("submit");
let rows = document.querySelectorAll(".row");

let guessCount = 0;
let gameOver = false;

button.onclick = function () {

    if (gameOver == true) {
        return;
    }

    let word = input.value.toLowerCase().trim();

    if (word.length != 5) {
        alert("Please enter a 5-letter word");
        return;
    }

    let valid = true;

    for (let i = 0; i < word.length; i++) {
        if (word[i] < "a" || word[i] > "z") {
            valid = false;
        }
    }

    if (valid == false) {
        alert("Please enter letters only");
        return;
    }

    let cells = rows[guessCount].querySelectorAll(".cell");

    for (let i = 0; i < 5; i++) {
        cells[i].innerText = word[i];
    }

    for (let i = 0; i < 5; i++) {

        if (word[i] == answer[i]) {
            cells[i].style.backgroundColor = "green";
            cells[i].style.color = "white";
            cells[i].style.borderColor = "green";
        }

        else if (answer.includes(word[i])) {
            cells[i].style.backgroundColor = "yellow";
            cells[i].style.color = "black";
            cells[i].style.borderColor = "yellow";
        }

        else {
            cells[i].style.backgroundColor = "gray";
            cells[i].style.color = "white";
            cells[i].style.borderColor = "gray";
        }
    }

    if (word == answer) {
        alert("Congratulations! You guessed the word!");
        input.disabled = true;
        button.disabled = true;
        gameOver = true;
        return;
    }

    guessCount++;

    if (guessCount == 6) {
        alert("Game over, the word was " + answer);
        input.disabled = true;
        button.disabled = true;
        gameOver = true;
    }

    input.value = "";
    input.focus();
};