// Define puzzles grouped by level
const levels = [
  {
    level: 1,
    puzzles: [
      { question: "What has hands but can’t clap?", options: ["A Clock ⏰","A Monkey 🐒","A Robot 🤖","A Chair 💺"], answer: "A Clock ⏰", reward: "⭐ You earned a star!" },
      { question: "What has a face but no mouth?", options: ["A Clock ⏰","A Mirror 🪞","A Cat 🐱","A Balloon 🎈"], answer: "A Mirror 🪞", reward: "🎁 You unlocked a gift!" },
      { question: "What goes up but never comes down?", options: ["Age 🎂","Balloon 🎈","Rocket 🚀","Rain 🌧️"], answer: "Age 🎂", reward: "🏆 You won a trophy!" },
      { question: "What has keys but can’t open locks?", options: ["Piano 🎹","Keyboard ⌨️","Map 🗺️","Book 📖"], answer: "Piano 🎹", reward: "🎶 You unlocked music!" },
      { question: "What gets wetter the more it dries?", options: ["Towel 🧻","Rain 🌧️","Soap 🧼","Sun ☀️"], answer: "Towel 🧻", reward: "💎 You found a gem!" }
    ]
  },
  {
    level: 2,
    puzzles: [
      { question: "What has a neck but no head?", options: ["Bottle 🍼","Shirt 👕","Lamp 💡","Snake 🐍"], answer: "Bottle 🍼", reward: "🥇 You got a medal!" },
      { question: "What has teeth but doesn’t bite?", options: ["Comb 💇","Saw 🪚","Zipper 🎒","Alligator 🐊"], answer: "Comb 💇", reward: "🍬 You got candy!" },
      { question: "What runs but never walks?", options: ["River 🌊","Car 🚗","Dog 🐶","Clock ⏰"], answer: "River 🌊", reward: "🌟 You earned a star!" },
      { question: "What has an eye but cannot see?", options: ["Needle 🪡","Storm 🌪️","Camera 📷","Fish 🐟"], answer: "Needle 🪡", reward: "🎉 You unlocked fireworks!" },
      { question: "What has a ring but no finger?", options: ["Phone 📱","Bell 🔔","Planet 🌍","Key 🔑"], answer: "Phone 📱", reward: "📱 You unlocked a phone!" }
    ]
  }
];

let currentLevel = 0;
let currentPuzzle = 0;
let timeLeft, countdown;

// Show puzzle
function showPuzzle() {
    let puzzle = levels[currentLevel].puzzles[currentPuzzle];
    document.getElementById("level").innerHTML = "Level " + (currentLevel+1);
    document.getElementById("question").innerHTML = puzzle.question;
    let optionsHTML = "";
    puzzle.options.forEach(opt => {
        optionsHTML += `<button type="button" onclick="checkAnswer('${opt}')">${opt}</button>`;
    });
    document.getElementById("options").innerHTML = optionsHTML;
    document.getElementById("result").innerHTML = "";
    startTimer();
}

// Timer
function startTimer() {
    timeLeft = 5;
    document.getElementById("timer").innerHTML = "⏳ " + timeLeft;
    countdown = setInterval(function() {
        document.getElementById("tick").play();
        timeLeft--;
        document.getElementById("timer").innerHTML = "⏳ " + timeLeft;
        if(timeLeft <= 0) {
            clearInterval(countdown);
            document.getElementById("result").innerHTML = "⏰ Time’s up! Correct answer: " + levels[currentLevel].puzzles[currentPuzzle].answer;
        }
    }, 1000);
}

// Answer checking
function checkAnswer(answer) {
    clearInterval(countdown);
    let puzzle = levels[currentLevel].puzzles[currentPuzzle];
    if(answer === puzzle.answer) {
        document.getElementById("result").innerHTML = "✅ Correct! " + puzzle.reward;
        document.getElementById("hooray").play();
        launchCelebration();
        setTimeout(nextPuzzle, 3000);
    } else {
        document.getElementById("result").innerHTML = "❌ Oops! Try again!";
        document.getElementById("fail").play();
    }
}

// Move to next puzzle/level
function nextPuzzle() {
    currentPuzzle++;
    if(currentPuzzle < levels[currentLevel].puzzles.length) {
        showPuzzle();
    } else {
        currentLevel++;
        currentPuzzle = 0;
        if(currentLevel < levels.length) {
            document.getElementById("question").innerHTML = "🎉 Level " + (currentLevel+1) + " unlocked!";
            document.getElementById("options").innerHTML = "";
            setTimeout(showPuzzle, 3000);
        } else {
            document.getElementById("question").innerHTML = "🏅 Game Over! You finished all levels!";
            document.getElementById("options").innerHTML = "";
            document.getElementById("result").innerHTML = "🎂 Amazing job!";
        }
    }
}

// Celebration (confetti + balloons)
function launchCelebration() {
    for(let i=0; i<30; i++) {
        let confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.backgroundColor = randomColor();
        confetti.style.animationDuration = (Math.random()*2+2) + "s";
        document.body.appendChild(confetti);
        setTimeout(()=>confetti.remove(), 3000);
    }
    for(let i=0; i<5; i++) {
        let balloon = document.createElement("div");
        balloon.className = "balloon";
        balloon.style.left = Math.random() * window.innerWidth + "px";
        balloon.style.background = "radial-gradient(circle at 30% 30%, "+randomColor()+", "+randomColor()+")";
        balloon.style.animationDuration = (Math.random()*3+4) + "s";
        document.body.appendChild(balloon);
        setTimeout(()=>balloon.remove(), 6000);
    }
}

function randomColor() {
    const colors = ["#ff69b4","#ffcc00","#00ffcc","#ff6600","#00bfff","#32cd32"];
    return colors[Math.floor(Math.random()*colors.length)];
}

// Start game immediately
window.onload = showPuzzle;
window.onload = function() {
    showPuzzle();

    // Set volumes
    document.getElementById("bgmusic").volume = 0.3;   // softer background
    document.getElementById("tick").volume = 1.0;      // loud ticking
    document.getElementById("hooray").volume = 1.0;    // loud cheer
    document.getElementById("fail").volume = 1.0;      // loud buzzer
};
