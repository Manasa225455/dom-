const quizData = [
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Output Method", "Digital Order Map"],
    answer: 0
  },
  {
    question: "Which method selects an element by ID?",
    options: ["getElementByClass", "getElementById", "querySelectorAll"],
    answer: 1
  },
  {
    question: "What does JSON stand for?",
    options: ["JavaScript Object Notation", "Java Source Object Network", "JQuery Syntax Overload"],
    answer: 0
  },
  {
    question: "Which keyword declares a variable in JS?",
    options: ["define", "var", "int"],
    answer: 1
  },
  {
    question: "Which tag embeds JavaScript in HTML?",
    options: ["<script>", "<js>", "<code>"],
    answer: 0
  }
];

let currentQuestion = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById("question").textContent = q.question;
  const optionsList = document.getElementById("options");
  optionsList.innerHTML = "";
  q.options.forEach((opt, index) => {
    const li = document.createElement("li");
    li.textContent = opt;
    li.onclick = () => checkAnswer(index);
    optionsList.appendChild(li);
  });
  document.getElementById("result").textContent = "";
}

function checkAnswer(selectedIndex) {
  const correct = quizData[currentQuestion].answer;
  const result = document.getElementById("result");
  if (selectedIndex === correct) {
    result.textContent = "✅ Correct!";
  } else {
    result.textContent = "❌ Try again.";
  }
  currentQuestion = (currentQuestion + 1) % quizData.length;
  setTimeout(loadQuestion, 1500);
}

window.onload = loadQuestion;

// Joke API
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").textContent = `${data.setup} 😂 ${data.punchline}`;
    })
    .catch(() => {
      document.getElementById("joke").textContent = "Oops! Couldn't fetch a joke.";
    });
}

// Carousel (basic sliding)
let currentSlide = 0;
const images = document.querySelectorAll(".images img");

document.querySelector(".next").onclick = () => {
  currentSlide = (currentSlide + 1) % images.length;
  updateCarousel();
};

document.querySelector(".prev").onclick = () => {
  currentSlide = (currentSlide - 1 + images.length) % images.length;
  updateCarousel();
};

function updateCarousel() {
  const offset = -currentSlide * 300;
  document.querySelector(".images").style.transform = `translateX(${offset}px)`;
}
