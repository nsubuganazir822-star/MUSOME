// --------------------- USER LOGIN / SIGNUP ---------------------
// with both username and password
function signupUser() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Please enter both username and password");
        return;
    }

    // enforce password exactly 6 characters
    if (password.length !== 6) {
        alert("Password must be exactly 6 characters long");
        return;
    }

    const storedPass = localStorage.getItem(username);
    if (storedPass) {
        // user already exists; treat this as login attempt
        if (storedPass === password) {
            localStorage.setItem("loggedInUser", username);
            alert("Welcome back! You have been logged in.");
            window.location.href = "profile.html";
            return;
        } else {
            alert("Incorrect password. You are not logged in.");
            // clear password field so user can try again
            document.getElementById("password").value = "";
            return;
        }
    }

    // new user: register and log in
    localStorage.setItem(username, password);
    localStorage.setItem("loggedInUser", username);
    alert("Sign up successful! You are now logged in.");
    window.location.href = "profile.html";
}

function loginUser() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Please enter both username and password");
        return;
    }

    // make sure the supplied password is six characters, matching the signup rule
    if (password.length !== 6) {
        alert("Password must be exactly 6 characters long");
        return;
    }

    const storedPass = localStorage.getItem(username);
    if (storedPass && storedPass === password) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "profile.html";
    } else {
        alert("Incorrect username or password. Please try again.");
        document.getElementById("password").value = "";
    }
}

// --------------------- QUIZ FUNCTIONALITY ---------------------
const quizQuestions = [
    { question: "What is 1 × 2?", options: ["1","2","3","4"], answer: "2" },
    { question: "Which of these is a core concept of Java?", options: ["Pointers","Inheritance","Template Metaprogramming","Manual Memory Management"], answer: "Inheritance" },
    { question: "Why is learning eService technologies important?", options: ["For designing hardware","To build and consume APIs","For desktop publishing","To edit images"], answer: "To build and consume APIs" },
    { question: "In DM1, what does SQL stand for?", options: ["Simple Query Language","Structured Query Language","Semi-Qualitative Logic","System Query Link"], answer: "Structured Query Language" }
];

let currentQuestion = 0;

function showQuestion() {
    const q = quizQuestions[currentQuestion];
    document.getElementById("question").innerText = q.question;
    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";
    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const correct = quizQuestions[currentQuestion].answer;
    alert(selected === correct ? "Correct!" : `Wrong! Correct answer: ${correct}`);
    currentQuestion++;
    if(currentQuestion < quizQuestions.length) showQuestion();
    else alert("Quiz finished!");
}