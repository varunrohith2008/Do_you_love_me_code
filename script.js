const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");
const questionText = document.querySelector(".question");

const noTexts = [
  "Are you sure?",
  "Really sure??",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you absolutely certain?",
  "This could be a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart ;(",
];

let noCount = 0;

noBtn.addEventListener("click", () => {
  if (noCount < noTexts.length) {
    noBtn.textContent = noTexts[noCount];
  } else {
    noBtn.textContent = "Please ;(";
  }
  noCount++;

  const currentSize = parseFloat(window.getComputedStyle(yesBtn).getPropertyValue('font-size'));
  yesBtn.style.fontSize = `${currentSize * 1.3}px`;

  const currentPaddingV = parseFloat(window.getComputedStyle(yesBtn).getPropertyValue('padding-top'));
  const currentPaddingH = parseFloat(window.getComputedStyle(yesBtn).getPropertyValue('padding-left'));
  yesBtn.style.padding = `${currentPaddingV * 1.3}px ${currentPaddingH * 1.3}px`;

  if (noCount === 2) questionText.textContent = "Please think about it carefully...";
  if (noCount === 4) questionText.textContent = "Okay, now I'm getting sad...";
  if (noCount === 6) questionText.textContent = "Are you really going to keep saying no?";
  if (noCount === 8) questionText.textContent = "I'm literally crying rn :(";
  if (noCount === 10) questionText.textContent = "Okay I give up... just kidding, SAY YES!";
});

// yes button functionality
yesBtn.addEventListener("click", () => {
  questionContainer.style.opacity = "0";
  setTimeout(() => {
    questionContainer.style.display = "none";
    heartLoader.style.display = "inherit";

    setTimeout(() => {
      heartLoader.style.display = "none";
      resultContainer.classList.add("show");
      gifResult.play();
    }, 3000);
  }, 400); // Wait for transition
});