const jsMCQs = [
    {
        id: 1,
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "float"],
        answer: "var"
    },
    {
        id: 2,
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "//", "/* */", "#"],
        answer: "//"
    },
    {
        id: 3,
        question: "Which data type is NOT supported by JavaScript?",
        options: ["Number", "Boolean", "Character", "String"],
        answer: "Character"
    },
    {
        id: 4,
        question: "Which method is used to print data in the console?",
        options: ["print()", "log()", "console.log()", "display()"],
        answer: "console.log()"
    },
    {
        id: 5,
        question: "Which operator is used to compare both value and type?",
        options: ["==", "=", "===", "!="],
        answer: "==="
    },
    {
        id: 6,
        question: "What will `typeof null` return?",
        options: ["null", "object", "undefined", "number"],
        answer: "object"
    },
    {
        id: 7,
        question: "Which function converts JSON data to a JavaScript object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.parse()"
    },
    {
        id: 8,
        question: "Which loop is guaranteed to execute at least once?",
        options: ["for", "while", "do...while", "foreach"],
        answer: "do...while"
    },
    {
        id: 9,
        question: "Which keyword is used to create a function?",
        options: ["function", "method", "def", "func"],
        answer: "function"
    },
    {
        id: 10,
        question: "Which array method adds an element at the end?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    }
];

const qusList = document.querySelector('.left-section .qus-list ul');
const qusList2 = document.querySelector('.right-section .qus-buttons');

jsMCQs.forEach((value, index) => {
    let qus = document.createElement('li');
    qus.classList.add('px-2', 'py-1');
    qus.innerHTML = `
        <button class="btn btn-primary w-100">${index + 1}</button>
    `
    qusList.appendChild(qus);

    let button = document.createElement('button');
    button.textContent = index + 1;
    // qusList2.appendChild(button);

})

const qus1Buttons = document.querySelectorAll('.left-section .qus-list ul button');
const displayQus = document.querySelector('.middle-section .card-header h3');
const displayAns = document.querySelector('.middle-section .card-body ul');
qus1Buttons.forEach((button) => {
    button.addEventListener('click', function (e) {
        displayAns.innerHTML = ''
        let value = e.target.textContent;
        displayQus.textContent = jsMCQs[value - 1].question;
        jsMCQs[value - 1].options.forEach((option) => {
            let li = document.createElement('li');
            li.innerHTML = `
                <input type="radio" name="option" value=${option} /> <label>${option}</label> 
            `
            displayAns.appendChild(li);
        })
    })
});

let currentIndex = 0;

function loadQuestion() {
    const que = jsMCQs[currentIndex];
    document.getElementById("question").innerText = que.question;

    let optionsHtml = "";
    que.options.forEach((opt) => {
        optionsHtml += `
            <label>
                <input type="radio" name="option" value="${opt}"> ${opt}
            </label><br>
        `;
    });

    document.getElementById("options").innerHTML = optionsHtml;
}


function nextQuestion() {
    if (currentIndex < jsMCQs.length - 1) {
        currentIndex++;
        loadQuestion();
    } else {

    }
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    } else {

    }
}


loadQuestion();

function checkAnswer() {
    let selectedOption = document.querySelector('input[name="option"]:checked');

    if (!selectedOption) {
        alert("Please select an option");
        return;
    }

    let correct = 0;

    if (selectedOption.value === jsMCQs[currentIndex].answer) {
        correct = 1;
    }

    prompt("Correct answers: " + correct);
}
