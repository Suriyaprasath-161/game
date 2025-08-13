var randomNumber = Math.floor(Math.random() * 100) + 1;
var attempts = 0;
var timeLeft = 30;
var timerId;

var warningSound = new Audio('saturday-morning-149905.mp3');
warningSound.load();
var loseSound = new Audio('080047_lose_funny_retro_video-game-80925.mp3');
loseSound.load();
var wrongSound = new Audio('wrong-answer-126515.mp3'); // Replace with your sound file
wrongSound.load();

var restartBtn = document.getElementById("restartBtn");
restartBtn.style.display = "none"; // Hide restart button at start

function startTimer() {
    timerId = setInterval(function () {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;

        if (timeLeft <= 5 && timeLeft > 0) {
            document.getElementById('timer').classList.add("red-alert");
            document.getElementById('msg').textContent = "⚠ Hurry up! Only " + timeLeft + " seconds left!";
            warningSound.currentTime = 5;
            warningSound.play();
        }

        if (timeLeft <= 0) {
            clearInterval(timerId);
            document.getElementById('btn').disabled = true;
            display("⏰ Time's up! Game Over. The number was " + randomNumber);
            loseSound.currentTime = 0;
            loseSound.play();
            restartBtn.style.display = "inline-block"; // Show restart
        }
    }, 1000);
}

function guessing() {
    var guessInput = document.getElementById('guessInput');
    var guess = parseInt(guessInput.value);
    attempts++;

    if (guess === randomNumber) {
        clearInterval(timerId);
        display("🎉 Congratulations! You won the game in " + attempts + " attempts.");
        document.getElementById('btn').disabled = true;
        document.body.classList.add("win-effect");
        restartBtn.style.display = "inline-block";
        var winSound = new Audio('Anime Wow Sound Effects Download - MobCup.Com.Co.mp3');
        winSound.currentTime = 0;
        winSound.play();
    } 
    else if (guess < randomNumber) {
        display("Too low! Try a higher number.");
        guessInput.value = ""; 
        wrongSound.currentTime = 0;
        wrongSound.play();
    } 
    else {
        display("Too high! Try a lower number.");
        guessInput.value = ""; 
        wrongSound.currentTime = 0;
        wrongSound.play();
    }

    guessInput.focus();
}

function display(msg) {
    document.getElementById('msg').textContent = msg;
}

restartBtn.addEventListener("click", function () {
    location.reload();
});

startTimer();
