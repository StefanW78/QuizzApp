let questions = [
  {
    question: "Wer hat HTML erfunden?",
    answer_1: "Lady Gaga?",
    answer_2: "Paul Kalkbrenner?",
    answer_3: "Tim Berners-Lee ?",
    answer_4: "Robbie Wiliams?",
    right_answer: 3,
  },
  {
    question: "Was bedeutet das HTML Tag &lt;a&gt;?",
    answer_1: "Text fett?",
    answer_2: "Container?",
    answer_3: "ein Link?",
    answer_4: "kursiv?",
    right_answer: 3,
  },
  {
    question: "Wie bindet man eine Website ein?",
    answer_1: "&lt;iframe&gt;, &lt;frame&gt;, and &lt;frameset&gt;?",
    answer_2: "&lt;iframe&gt;?",
    answer_3: "&lt;frame&gt;?",
    answer_4: "&lt;frameset&gt;?",
    right_answer: 3,
  },
  {
    question: "Welches Attribut kann man nicht für Textarea verwenden?",
    answer_1: "readonly?",
    answer_2: "max?",
    answer_3: "from?",
    answer_4: "spellcheck?",
    right_answer: 1,
  },
  {
    question:
      "Wie wählst du alle Elemente vom Typ &lt;a&gt; mit dem Attribut title aus?",
    answer_1: "a[title]{...}?",
    answer_2: "a > title {...}?",
    answer_3: "a.title {...}?",
    answer_4: "a=title {...}?",
    right_answer: 1,
  },
  {
    question: "Wie definiert man in JavaScript eine Variable?",
    answer_1: "let 100 = rate; ?",
    answer_2: "100 = let rate; ?",
    answer_3: "rate = 100; ?",
    answer_4: "let rate = 100; ?",
    right_answer: 4,
  },
];

let currentQuestion = 0;

let rightQuestions = 0;

let AUDIO_SUCCESS = new Audio("./audio/ringring.mp3");
let AUDIO_FAIL = new Audio("./audio/Schuss.mp3");

function init() {
  document.getElementById("all-questions").innerHTML = questions.length;
  showQuestion();
}

function showQuestion() {
  if (gameisOver()) {
    showEndScreen();
  } else {
    updateToNextQuestion();
    updateProgressBar();
  }
}

function gameisOver() {
  return currentQuestion >= questions.length;
}

function answer(selection) {
  console.log("Selected Answer: " + selection);
  let question = questions[currentQuestion];
  let selectedQuestionNumber = selection.slice(-1);
  console.log("Selected Number: " + selectedQuestionNumber);
  console.log("right anser is: " + question["right_answer"]);

  let idOfRightAnswer = `answer_${question["right_answer"]}`;

  if (rightAnswerSelected(selectedQuestionNumber)) {
    console.log("richtige Antwort");
    rightQuestions++;
    AUDIO_SUCCESS.play();
    document.getElementById(selection).parentNode.classList.add("bg-success");
  } else {
    console.log("falsche Antwort");
    document.getElementById(selection).parentNode.classList.add("bg-danger");
    AUDIO_FAIL.play();
    document
      .getElementById(idOfRightAnswer)
      .parentNode.classList.add("bg-success");
  }
  document.getElementById("next-button").disabled = false;
}

function rightAnswerSelected(selectedQuestionNumber) {
  return selectedQuestionNumber == question["right_answer"];
}

function nextQuestion() {
  currentQuestion++;

  document.getElementById("next-button").disabled = true;
  resetAnswerButtons();
  showQuestion();
}

function resetAnswerButtons() {
  document.getElementById("answer_1").parentNode.classList.remove("bg-success");
  document.getElementById("answer_1").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_2").parentNode.classList.remove("bg-success");
  document.getElementById("answer_2").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_3").parentNode.classList.remove("bg-success");
  document.getElementById("answer_3").parentNode.classList.remove("bg-danger");
  document.getElementById("answer_4").parentNode.classList.remove("bg-success");
  document.getElementById("answer_4").parentNode.classList.remove("bg-danger");
}

function restartGame() {
  document.getElementById("header-image").src = "./img/parrot-4192002_1920.jpg";
  document.getElementById("end-screen").style = "display: none;";
  document.getElementById("question-body").style = "";
  rightQuestions = 0;
  currentQuestion = 0;
  init();
}

function showEndScreen() {
  document.getElementById("end-screen").style = "";
  document.getElementById("question-body").style = "display: none;";

  document.getElementById("amountofQuestions").innerHTML = questions.length;
  document.getElementById("amountofRightQuestions").innerHTML = rightQuestions;
  document.getElementById("header-image").src = "./img/winning.png";
}

function updateProgressBar() {
  let percent = (currentQuestion + 1) / questions.length;
  percent = Math.round(percent * 100);
  document.getElementById("progress-bar").innerHTML = `${percent} %`;
  document.getElementById("progress-bar").style = `width: ${percent}%;`;
}

function updateToNextQuestion() {
  let question = questions[currentQuestion];

  document.getElementById("question-number").innerHTML = currentQuestion + 1;
  document.getElementById("questionText").innerHTML = question["question"];
  document.getElementById("answer_1").innerHTML = question["answer_1"];
  document.getElementById("answer_2").innerHTML = question["answer_2"];
  document.getElementById("answer_3").innerHTML = question["answer_3"];
  document.getElementById("answer_4").innerHTML = question["answer_4"];
}
