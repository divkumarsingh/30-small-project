

const questions = [
    {
        question: "Which is the largest mammal in the world?",
        answers: [
            {text: "Elephant", correct: false},
            {text: "Giraffe", correct: false},
            {text: "Shark", correct: false},
            {text: "Blue Whale", correct: true},
        ]
    },
    {
        question: "Which is the smallest continent in the world?",
        answers: [
            {text: "Asia", correct: false},
            {text: "Australia", correct: true},
            {text: "Europe", correct: false},
            {text: "Africa", correct: false},
        ]
    },
    {
        question: "Which is the highest peak in the world?",
        answers: [
            {text: "Mount Abu", correct: false},
            {text: "K2", correct: false},
            {text: "Kenchenjunga", correct: false},
            {text: "Everest", correct: true},
        ]
    },
    {
        question: "Which is the Second largest country in the world?",
        answers: [
            {text: "Russia", correct: false},
            {text: "USA", correct: false},
            {text: "Canada", correct: true},
            {text: "Africa", correct: false},
        ]
    }
];

const questionElement = document.getElementById("questions");
const answerButton = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next;";
    showQuestions();
}

function showQuestions(){
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
}
