document.addEventListener("DOMContentLoaded", () => {
    const logo = document.getElementById("logo");
    
    if (logo) {
        logo.addEventListener("click", () => {
            window.location.href = "index.html"; 
        });
    }
});

function switchScreen() {
    const screen1 = document.getElementById("screen-1");
    const screen2 = document.getElementById("screen-2");

    if (getComputedStyle(screen1).display !== "none") {
        screen1.style.display = "none";
        screen2.style.display = "flex";
    } else {
        screen2.style.display = "none";
        screen1.style.display = "flex";
    }
}

// ===================================
let wordslist = [];
let filteredList = [];
let currentIndex = 0;

const engword = document.getElementById('eng-word');
const arword = document.getElementById('ar-word');
const type = document.getElementById('type');

const shuffleBtn = document.getElementById('shuffle'); 
const speakerBtn = document.getElementById('speaker');
const levelRadios = document.querySelectorAll('input[name="level"]');

async function loadwordsdeck() {
  try {
    
    const response = await fetch('english-arabic.json'); 

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    wordslist = await response.json();

    
    const checkedRadio = document.querySelector('input[name="level"]:checked');
    const selectedLevel = checkedRadio ? checkedRadio.value : 'A1';

    
    filteredList = wordslist.filter(item => item["value/level"] === selectedLevel);

    if (filteredList.length > 0) {
      currentIndex = 0;
      displayWord(currentIndex);
    } else {
      
        
      filteredList = [...wordslist];
      displayWord(0);
    }

  } catch (error) {
    console.error("Could not load .json:", error);
  }
}

function displayWord(index) {
  if (!filteredList || filteredList.length === 0) return;

  const card = filteredList[index];

  
  if (engword) engword.textContent = card["value/word"];
  if (arword) arword.textContent = card["value/translate"];
  if (type) type.textContent = card["value/type"];

  
  const screen1 = document.getElementById("screen-1");
  const screen2 = document.getElementById("screen-2");
  if (screen1 && screen2) {
    screen1.style.display = "flex";
    screen2.style.display = "none";
  }
}


levelRadios.forEach(radio => {
  radio.addEventListener('change', (e) => {
    const selectedLevel = e.target.value;
    filteredList = wordslist.filter(item => item["value/level"] === selectedLevel);

    if (filteredList.length > 0) {
      currentIndex = 0;
      displayWord(currentIndex);
    }
  });
});

if (shuffleBtn) {
  shuffleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (filteredList.length === 0) return;

    currentIndex = Math.floor(Math.random() * filteredList.length);
    displayWord(currentIndex);
  });
}

if (speakerBtn) {
  speakerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const word = document.getElementById('eng-word')?.textContent;
    if (word) speakword(word);
  });
}

function speakword(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  speechSynthesis.speak(utterance);
}

loadwordsdeck();