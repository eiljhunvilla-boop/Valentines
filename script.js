// Elements
const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
const header = document.getElementById('header');
const question = document.getElementById('question');
const character = document.getElementById('character');
const card = document.querySelector('.card');

let stageIndex = 0;
let noClicks = 0; // Track No button clicks per stage

// Stage images & text
const stages = [
  // Stage 0: First card
  {header: "Hey Cutie!", question: "Will you be my Valentine?", img: "assets/cat1.jpg"},
  {header: "Wait...", question: "Are you sure?", img: "assets/cat2.jpg"},
  {header: "Wait...", question: "Please baby...", img: "assets/cat3.jpg"},
  {header: "Wait...", question: "Don't do this to me :(", img: "assets/cat4.jpg"},
  {header: "Please?", question: "You have no choice now! ❤️", img: "assets/cat5.jpg"},
  // Final stage: Yes click confirmation
  {header: "YAY! Happy Valentine's Day!", question: "I love you so much! ❤️", img: "assets/cat5.jpg"}
];

// Move No button randomly inside the card
function moveNoButton() {
  const maxX = card.offsetWidth - noBtn.offsetWidth - 20;
  const maxY = card.offsetHeight - noBtn.offsetHeight - 60;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY + 40; // leave space for text
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

// Grow Yes button
function growYesButton() {
  const currentHeight = yesBtn.offsetHeight;
  const currentWidth = yesBtn.offsetWidth;
  yesBtn.style.height = `${currentHeight + 20}px`;
  yesBtn.style.width = `${currentWidth + 20}px`;

  const cardHeight = card.offsetHeight;
  card.style.height = `${cardHeight + 20}px`;
}

// Update stage content
function updateStage(index) {
  const stage = stages[index];
  header.textContent = stage.header;
  question.textContent = stage.question;
  character.src = stage.img;

  // Reset No button for new stage
  if (index < stages.length - 2) {
    noBtn.style.display = 'inline-block';
    noBtn.style.position = 'static';
    noClicks = 0;
  } else if (index === stages.length - 2) {
    // Final stage: remove No button
    noBtn.style.display = 'none';
  }
}

// Confetti effect for final stage
function showConfetti() {
  const confetti = document.createElement('div');
  confetti.classList.add('confetti');
  card.appendChild(confetti);

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement('div');
    piece.classList.add('piece');
    piece.style.left = Math.random() * card.offsetWidth + 'px';
    piece.style.animationDuration = 2 + Math.random() * 3 + 's';
    piece.style.backgroundColor = `hsl(${Math.random()*360}, 100%, 50%)`;
    confetti.appendChild(piece);
  }
}

// No button click: move up to 3 times per stage
noBtn.addEventListener('click', () => {
  if (stageIndex < stages.length - 2) { // avoid final Yes-only stage
    noClicks++;
    if (noClicks <= 3) {
      moveNoButton();
    }
    if (noClicks === 3) {
      stageIndex++;
      updateStage(stageIndex);
      growYesButton();
    }
  }
});

// Yes button click
yesBtn.addEventListener('click', () => {
  stageIndex = stages.length - 1; // final confirmation stage
  updateStage(stageIndex);
  yesBtn.style.width = '100%';
  yesBtn.style.height = '120px';
  noBtn.style.display = 'none';
  showConfetti();
});

// Initialize first card
updateStage(stageIndex);
