// Navigate to level
function goLevel(level) {
  localStorage.setItem("level", level);
  window.location = "level.html";
}

// Get level & day
const level = localStorage.getItem("level");
const day = localStorage.getItem("day");

// Load data
let data = JSON.parse(localStorage.getItem("flashcards")) || {};

// Initialize structure
if (level && day) {
  if (!data[level]) data[level] = {};
  if (!data[level]["Day" + day]) data[level]["Day" + day] = [];
}

// Get cards
let cards = (level && day) ? data[level]["Day" + day] : [];

let index = 0;
let cardElements = [];

//// Render cards
//function renderCards() {
//  const container = document.getElementById("carousel");
//  if (!container) return;
//
//  // Create cards first time
//  if (cardElements.length === 0) {
//    cards.forEach((c) => {
//      let div = document.createElement("div");
//      div.className = "card-item";
//
//      div.innerHTML = `
//        <div class="inner">
//          <div class="front">${c.german}</div>
//          <div class="back">${c.english}</div>
//        </div>
//      `;
//
//      container.appendChild(div);
//      cardElements.push(div);
//    });
//  }
//
//  // Update positions
//  cardElements.forEach((el, i) => {
//    el.className = "card-item";
//
//    let pos = i - index;
//
//    if (pos >= -2 && pos <= 2) {
//      el.style.display = "flex";
//      el.classList.add("card-" + pos);
//    } else {
//      el.style.display = "none";
//    }
//
//    // ONLY center card can flip
//    el.onclick = null;
//
//    if (pos === 0) {
//     el.onclick = () => {
//      el.classList.toggle("rotate");
//     };
//   }
//
//  });
//
//  cards.forEach((c) => {
//  let div = document.createElement("div");
//  div.className = "card-item";
//
//  div.innerHTML = `
//    <div class="card-content">
//      <span class="word">${c.german}</span>
//      <button class="audio-btn">🔊</button>
//    </div>
//  `;
//
//  // 🔊 audio button
//  const btn = div.querySelector(".audio-btn");
//  btn.onclick = (e) => {
//    e.stopPropagation();
//    speak(c.german);
//  };
//
//  container.appendChild(div);
//  cardElements.push(div);
//});
//
//  // Counter
//  let counter = document.getElementById("counter");
//  if (counter) {
//    counter.innerText = (index + 1) + " / " + cards.length;
//  }
//}

function renderCards() {
  const container = document.getElementById("carousel");
  if (!container) return;

  // Create cards once
  if (cardElements.length === 0) {
    cards.forEach((c) => {
      let div = document.createElement("div");
      div.className = "card-item";

      div.innerHTML = `
        <div class="inner">
          <div class="front">
            <span class="word">${c.german}</span>
            <button class="audio-btn">🔊</button>
          </div>
          <div class="back">
            ${c.english}
          </div>
        </div>
      `;

      // 🔊 audio
      const btn = div.querySelector(".audio-btn");
      btn.onclick = (e) => {
        e.stopPropagation();
        speak(c.german);
      };

      container.appendChild(div);
      cardElements.push(div);
    });
  }

  // Update positions
  cardElements.forEach((el, i) => {
    el.className = "card-item";

    let pos = i - index;

    if (pos >= -2 && pos <= 2) {
      el.style.display = "flex";
      el.classList.add("card-" + pos);
    } else {
      el.style.display = "none";
    }

    // Flip only center card
    el.onclick = null;
    if (pos === 0) {
      el.onclick = () => el.classList.toggle("rotate");
    }
  });

  // Counter
  let counter = document.getElementById("counter");
  if (counter) {
    counter.innerText = (index + 1) + " / " + cards.length;
  }
}

// Next
function nextCard() {
  if (index < cards.length - 1) {
    index++;
    renderCards();
  }
}

// Previous
function prevCard() {
  if (index > 0) {
    index--;
    renderCards();
  }
}

// Add card
function addCard() {
  let g = document.getElementById("german").value.trim();
  let e = document.getElementById("english").value.trim();

  if (!g || !e) return alert("Fill both fields");

  let newCard = { german: g, english: e };

  data[level]["Day" + day].push(newCard);
  localStorage.setItem("flashcards", JSON.stringify(data));

  cards = data[level]["Day" + day];

  let container = document.getElementById("carousel");
  let div = document.createElement("div");
  div.className = "card-item";

  div.innerHTML = `
    <div class="card-content">
      <span class="word">${g}</span>
      <button class="audio-btn">🔊</button>
    </div>
  `;

  // 🔊 audio button
  const btn = div.querySelector(".audio-btn");
  btn.onclick = (e) => {
    e.stopPropagation();
    speak(g);
  };

  // optional rotation click
  div.onclick = () => div.classList.toggle("rotate");

  container.appendChild(div);
  cardElements.push(div);

  document.getElementById("german").value = "";
  document.getElementById("english").value = "";

  index = cards.length - 1;
  renderCards();
}

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE"; // German voice
  speechSynthesis.speak(utterance);
}

function goHome() {
  window.location = "index.html";
}

function goFlashcards() {
  window.location = "flashcards.html";
}

// Init
window.onload = renderCards;