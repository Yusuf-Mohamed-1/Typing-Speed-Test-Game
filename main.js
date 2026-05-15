const words = [
  [
    "Hello",
    "Code",
    "Town",
    "Scala",
    "Funny",
    "Task",
    "Roles",
    "Test",
    "Github",
    "Rust",
  ],
  [
    "Twitter",
    "Testing",
    "Youtube",
    "Linkedin",
    "Internet",
    "Leetcode",
    "Country",
    "Python",
    "Playing",
    "Styling",
  ],
  [
    "Paradigm",
    "Cascade",
    "Extraordinary",
    "Characterization",
    "Responsiveness",
    "Javascript",
    "Documentation",
    "Dependencies",
    "Programming",
    "Destructuring",
  ],
];

const lvls = {
  Easy: 5,
  Normal: 4,
  Hard: 3,
};

if (localStorage.getItem("radio")) {
  const radioToChecked = document.querySelector(
    `input[name="lvl"][value="${localStorage.getItem("radio")}"]`,
  );
  if (radioToChecked) {
    radioToChecked.checked = true;
  }
}
let startButton = document.querySelector(".start");
let lvlName = document.querySelector(".message .lvl");
let lvlSeconds = document.querySelector(".message .seconds");
let theWord = document.querySelector(".the-word");
let upcomingWords = document.querySelector(".upcoming-words");
let input = document.querySelector(".input");
let timeLetfSeconds = document.querySelector(".time span");
let scoreGot = document.querySelector(".score .got");
let scoreTotal = document.querySelector(".score .total");
let finishMessage = document.querySelector(".finish");
let allRadios = document.querySelectorAll('input[type="radio"]');
let radio = document.querySelector('input[type="radio"]:checked');
let playAgain = document.querySelector(".again");
let dataSetValue = document.querySelector('input[type="radio"]:checked').dataset
  .val;
let gameWord = [...words[dataSetValue]];
let start;
let gameInstr = document.querySelector(".instr");

let defaultLvlName = localStorage.getItem("radio") || Object.keys(lvls)[0];
let defaultLvlSeconds = lvls[defaultLvlName];

updateLevel();

allRadios.forEach((radio) => {
  radio.onchange = function (e) {
    defaultLvlName = e.target.value;
    defaultLvlSeconds = lvls[defaultLvlName];

    dataSetValue = e.target.dataset.val;
    gameWord = [...words[dataSetValue]];

    updateLevel();
    localStorage.setItem("radio", e.target.value);
  };
});

function updateLevel() {
  lvlName.innerHTML = defaultLvlName;
  lvlSeconds.innerHTML = defaultLvlSeconds;
  timeLetfSeconds.innerHTML = defaultLvlSeconds;
  scoreTotal.innerHTML = gameWord.length;
}

input.onpaste = function () {
  return false;
};

startButton.onclick = function () {
  this.style.display = "none";
  input.focus();
  document.querySelector("form").style.display = "none";
  playAgain.style.display = "block";
  finishMessage.innerHTML = "";
  finishMessage.style.display = "block";
  gameInstr.style.display = "none";

  genWords();
};

function genWords() {
  let randomWord = gameWord[Math.floor(Math.random() * gameWord.length)];
  let wordIndex = gameWord.indexOf(randomWord);
  gameWord.splice(wordIndex, 1);
  theWord.innerHTML = randomWord;

  upcomingWords.innerHTML = "";
  for (let i = 0; i < gameWord.length; i++) {
    let div = document.createElement("div");
    div.appendChild(document.createTextNode(gameWord[i]));
    upcomingWords.appendChild(div);
  }
  startPlay();
}
let firstRound = true;

function startPlay() {
  if (firstRound) {
    timeLetfSeconds.innerHTML = defaultLvlSeconds + 3;
    firstRound = false;
  } else {
    timeLetfSeconds.innerHTML = defaultLvlSeconds;
  }

  start = setInterval(() => {
    timeLetfSeconds.innerHTML--;
    if (timeLetfSeconds.innerHTML === "0") {
      clearInterval(start);
      if (theWord.innerHTML.toLowerCase() === input.value.toLowerCase()) {
        input.value = "";
        scoreGot.innerHTML++;
        if (gameWord.length > 0) {
          genWords();
        } else {
          let span = document.createElement("span");
          span.className = "won";
          span.appendChild(document.createTextNode("Congratulations"));
          finishMessage.appendChild(span);
          upcomingWords.style.display = "none";
        }
      } else {
        let span = document.createElement("span");
        span.className = "losed";
        span.appendChild(document.createTextNode("Game Over"));
        finishMessage.appendChild(span);
      }
    }
  }, 1000);
}

playAgain.addEventListener("click", function () {
  clearInterval(start);
  gameWord = [...words[dataSetValue]];
  firstRound = true;
  timeLetfSeconds.innerHTML = defaultLvlSeconds;
  theWord.innerHTML = "Start";
  scoreGot.innerHTML = 0;
  input.value = "";
  input.focus();
  upcomingWords.innerHTML = "Words Will Show Here";
  upcomingWords.style.display = "flex";
  startButton.style.display = "block";
  document.querySelector("form").style.display = "flex";
  playAgain.style.display = "none";
  finishMessage.style.display = "none";
  gameInstr.style.display = "block";
});
