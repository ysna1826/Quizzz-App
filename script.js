document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");

  const questions = [
    {
      question: "In which year RCB won the IPL trophy?",
      choices: [2016, 2019, 2022, 2025],
      answer: 2025,
    },
    {
      question: "Who is the Highest Run Scorer in the IPL?",
      choices: ["Virat Kohli", "Rohit Sharma", "David Warner", "MS Dhoni"],
      answer: "Virat Kohli",
    },
    {
      question: "Who is the Highest Wicket Taker in the IPL?",
      choices: [
        "Bhuvaneshwar Kumar",
        "Yuzi Chahal",
        "Piyush Chalwa",
        "DJ Bravo",
      ],
      answer: "Yuzi Chahal",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  startBtn.addEventListener("click", startQuiz);
  nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });
  restartBtn.addEventListener("click", restartQuiz);

  function startQuiz() {
    startBtn.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
  }

  function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;

    currentQuestion.choices.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => selectAnswer(li, choice));
      choicesList.appendChild(li);
    });
  }

  function resetState() {
    nextBtn.classList.add("hidden");
    while (choicesList.firstChild) {
      choicesList.removeChild(choicesList.firstChild);
    }
  }

  function selectAnswer(selectedLi, choice) {
    const correctAnswer = questions[currentQuestionIndex].answer;

    if (choice === correctAnswer) {
      score++;
      selectedLi.style.backgroundColor = "#2ecc71";
      selectedLi.style.color = "white";
    } else {
      selectedLi.style.backgroundColor = "#e67e22";
      selectedLi.style.color = "white";
    }

    Array.from(choicesList.children).forEach((li) => {
      if (li.textContent == correctAnswer) {
        li.style.backgroundColor = "#2ecc71";
        li.style.color = "white";
      }
      li.style.pointerEvents = "none";
    });

    nextBtn.classList.remove("hidden");
  }

  function showResult() {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} / ${questions.length}`;
  }

  function restartQuiz() {
    resultContainer.classList.add("hidden");
    startBtn.classList.remove("hidden");
  }
});
