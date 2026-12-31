const questions = [

    // ========== PHYSICS (10 QUESTIONS) ==========

    {
        question: "Projectile ki maximum height find karne ka formula kya hai?",
        answers: [
            "u²sin²θ / 2g",
            "u²sin2θ / g",
            "2u sinθ / g",
            "u² / g"
        ],
        correctAnswer: 0
    },
    {
        question: "Uniform circular motion mein centripetal acceleration kya hota hai?",
        answers: ["vr", "v/r", "v²/r", "r/v²"],
        correctAnswer: 2
    },
    {
        question: "Ek body 2 m radius ke circle mein 4 m/s speed se move kar rahi hai. Centripetal acceleration find karo.",
        answers: ["4 m/s²", "6 m/s²", "8 m/s²", "16 m/s²"],
        correctAnswer: 2
    },
    {
        question: "Ek pendulum ki length 1 m hai aur g = π² m/s² hai. Uska time period kitna hoga?",
        answers: ["1 second", "2 seconds", "3 seconds", "4 seconds"],
        correctAnswer: 1
    },
    {
        question: "Ek spring ka spring constant 100 N/m hai aur use 0.1 m stretch kiya gaya. Restoring force kitna hoga?",
        answers: ["1 N", "5 N", "10 N", "20 N"],
        correctAnswer: 2
    },
    {
        question: "Earth ke centre par gravitational acceleration ki value kya hoti hai?",
        answers: ["g", "2g", "g/2", "0"],
        correctAnswer: 3
    },
    {
        question: "Earth ki surface se Earth ke radius ke barabar height par gravitational acceleration kitna hoga?",
        answers: ["g", "g/2", "g/4", "2g"],
        correctAnswer: 2
    },
    {
        question: "Escape velocity ka formula kya hai?",
        answers: ["√gR", "√2gR", "2gR", "gR"],
        correctAnswer: 1
    },
    {
        question: "Circular orbit mein satellite ki orbital speed ka formula kya hai?",
        answers: ["√(GM/r)", "GM/r", "√(GMr)", "GM/r²"],
        correctAnswer: 0
    },
    {
        question: "Ek body ka mass 2 kg aur velocity 5 m/s hai. Uska momentum find karo.",
        answers: ["5 kg m/s", "7 kg m/s", "10 kg m/s", "15 kg m/s"],
        correctAnswer: 2
    },


    // ========== MATHS (10 QUESTIONS) ==========

    {
        question: "Agar f(x) = 2x² - 3x + 1 hai, toh f(2) ki value find karo.",
        answers: ["2", "3", "4", "5"],
        correctAnswer: 1
    },
    {
        question: "f(x) = √(x - 3) ka domain kya hoga?",
        answers: ["x > 3", "x ≥ 3", "x < 3", "All real numbers"],
        correctAnswer: 1
    },
    {
        question: "Agar f(x) = x² + 1 hai, toh f(f(1)) ki value find karo.",
        answers: ["2", "4", "5", "10"],
        correctAnswer: 2
    },
    {
        question: "Matrix [[2, 3], [1, 4]] ka determinant find karo.",
        answers: ["3", "5", "8", "11"],
        correctAnswer: 1
    },
    {
        question: "Matrix [[1, 2], [3, 4]] ka trace find karo.",
        answers: ["4", "5", "6", "10"],
        correctAnswer: 1
    },
    {
        question: "Agar log₂x = 3 hai, toh x ki value kya hogi?",
        answers: ["6", "8", "9", "16"],
        correctAnswer: 1
    },
    {
        question: "Equation 2^(x + 1) = 16 ko solve karo.",
        answers: ["2", "3", "4", "5"],
        correctAnswer: 1
    },
    {
        question: "First 10 natural numbers ka sum find karo.",
        answers: ["45", "50", "55", "60"],
        correctAnswer: 2
    },
    {
        question: "Equation x² + 4x + 4 = 0 ke roots ka product find karo.",
        answers: ["2", "4", "-4", "-2"],
        correctAnswer: 1
    },
    {
        question: "Infinite GP 8 + 4 + 2 + 1 + ... ka sum find karo.",
        answers: ["12", "14", "16", "18"],
        correctAnswer: 2
    },


    // ========== CHEMISTRY (10 QUESTIONS) ==========

    {
        question: "Inmein se kis element ki electronegativity sabse zyada hoti hai?",
        answers: ["Oxygen", "Nitrogen", "Fluorine", "Chlorine"],
        correctAnswer: 2
    },
    {
        question: "NH₃ molecule ka shape kya hota hai?",
        answers: ["Linear", "Trigonal planar", "Trigonal pyramidal", "Tetrahedral"],
        correctAnswer: 2
    },
    {
        question: "CH₄ mein carbon ki hybridisation kya hoti hai?",
        answers: ["sp", "sp²", "sp³", "dsp²"],
        correctAnswer: 2
    },
    {
        question: "Inmein se kis molecule ka dipole moment zero hota hai?",
        answers: ["H₂O", "NH₃", "CO₂", "SO₂"],
        correctAnswer: 2
    },
    {
        question: "N₂ molecule ka bond order kitna hota hai?",
        answers: ["1", "2", "3", "4"],
        correctAnswer: 2
    },
    {
        question: "Inmein se kis element ka atomic radius sabse bada hai?",
        answers: ["Li", "Na", "K", "Rb"],
        correctAnswer: 3
    },
    {
        question: "Na, Mg, Al aur Si mein sabse zyada first ionisation enthalpy kiski hai?",
        answers: ["Na", "Mg", "Al", "Si"],
        correctAnswer: 3
    },
    {
        question: "Ethene (C₂H₄) mein kitne sigma aur pi bonds hote hain?",
        answers: ["4σ, 1π", "5σ, 1π", "6σ, 1π", "5σ, 2π"],
        correctAnswer: 1
    },
    {
        question: "Inmein se kaunsa molecule sabse strong hydrogen bonding banata hai?",
        answers: ["HCl", "HF", "HBr", "HI"],
        correctAnswer: 1
    },
    {
        question: "Water molecule ka approximate bond angle kitna hota hai?",
        answers: ["90°", "104.5°", "109.5°", "120°"],
        correctAnswer: 1
    }

];

let currentQuestion = 0;
let score = 0;
let answered = false;



function startQuiz() {
    localStorage.setItem("quizScore", 0);
    localStorage.setItem("totalQuestions", questions.length);
    window.location.href = "quiz.html";
}

function displayQuestion() {
    let current = questions[currentQuestion];

    document.getElementById("question").innerText = current.question;
    document.getElementById("question-number").innerText =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    let answerBox = document.getElementById("answer-buttons");
    answerBox.innerHTML = "";

    document.getElementById("feedback").innerText = "";
    document.getElementById("next-btn").disabled = true;

    answered = false;

    for (let i = 0; i < current.answers.length; i++) {
        let button = document.createElement("button");

        button.innerText = current.answers[i];
        button.classList.add("answer-btn");

        button.addEventListener("click", function() {
            selectAnswer(i);
        });

        answerBox.appendChild(button);
    }
}


function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    let current = questions[currentQuestion];
    let buttons = document.querySelectorAll(".answer-btn");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;

        if (i === selectedIndex) {
            buttons[i].classList.add("correct");
        }
    }

    if (selectedIndex === current.correctAnswer) {
        score++;
        document.getElementById("feedback").innerText = "Correct Answer!";
    } else {
        document.getElementById("feedback").innerText = "Wrong Answer!";
    }

    document.getElementById("next-btn").disabled = false;
}


function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        localStorage.setItem("quizScore", score);
        window.location.href = "results.html";
    }
}

function showResults() {
    let finalScore = localStorage.getItem("quizScore");
    let total = localStorage.getItem("totalQuestions");

    if (finalScore === null) {
        document.getElementById("final-score").innerText =
            "Please start the quiz first!";
    } else {
        document.getElementById("final-score").innerText =
            "You scored " + finalScore + " out of " + total + "!";
    }
}


function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    localStorage.removeItem("quizScore");
    localStorage.removeItem("totalQuestions");

    window.location.href = "index.html";
}

if (document.getElementById("question")) {
    displayQuestion();
}

if (document.getElementById("final-score")) {
    showResults();
}


