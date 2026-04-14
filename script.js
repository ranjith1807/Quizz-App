const quizData = {
    "General Knowledge": [
        { q: "Capital of Australia?", options: ["Canberra", "Sydney", "Melbourne", "Perth"], answer: "Canberra" },
        { q: "Largest ocean?", options: ["Pacific", "Atlantic", "Indian", "Arctic"], answer: "Pacific" },
        { q: "Smallest country?", options: ["Vatican City", "Monaco", "Nauru", "Tuvalu"], answer: "Vatican City" },
        { q: "Longest river?", options: ["Nile", "Amazon", "Yangtze", "Mississippi"], answer: "Nile" },
        { q: "Highest mountain?", options: ["Everest", "K2", "Kangchenjunga", "Lhotse"], answer: "Everest" },
        { q: "Currency of Japan?", options: ["Yen", "Yuan", "Won", "Baht"], answer: "Yen" },
        { q: "Largest continent?", options: ["Asia", "Africa", "North America", "Europe"], answer: "Asia" },
        { q: "Author of Hamlet?", options: ["Shakespeare", "Dickens", "Austen", "Hemingway"], answer: "Shakespeare" },
        { q: "Planet closest to Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], answer: "Mercury" },
        { q: "Hardest natural substance?", options: ["Diamond", "Gold", "Iron", "Platinum"], answer: "Diamond" }
    ],
    "History": [
        { q: "Who discovered America?", options: ["Columbus", "Magellan", "Cook", "Vespucci"], answer: "Columbus" },
        { q: "First US President?", options: ["Washington", "Lincoln", "Jefferson", "Adams"], answer: "Washington" },
        { q: "Year WWII ended?", options: ["1945", "1939", "1918", "1914"], answer: "1945" },
        { q: "Ancient civilization built pyramids?", options: ["Egyptians", "Romans", "Greeks", "Mayans"], answer: "Egyptians" },
        { q: "Who painted Mona Lisa?", options: ["Da Vinci", "Van Gogh", "Picasso", "Michelangelo"], answer: "Da Vinci" },
        { q: "French Revolution year?", options: ["1789", "1776", "1812", "1688"], answer: "1789" },
        { q: "First man on moon?", options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"], answer: "Neil Armstrong" },
        { q: "Roman Empire fell in?", options: ["476 AD", "1453 AD", "1066 AD", "395 AD"], answer: "476 AD" },
        { q: "Inventor of telephone?", options: ["Bell", "Edison", "Tesla", "Marconi"], answer: "Bell" },
        { q: "Nelson Mandela country?", options: ["South Africa", "Nigeria", "Kenya", "Egypt"], answer: "South Africa" }
    ],
    "Maths": [
        { q: "12 x 12?", options: ["144", "124", "134", "154"], answer: "144" },
        { q: "Square root of 64?", options: ["8", "6", "7", "9"], answer: "8" },
        { q: "Pi value (approx)?", options: ["3.14", "3.41", "3.12", "3.24"], answer: "3.14" },
        { q: "50% of 200?", options: ["100", "50", "150", "25"], answer: "100" },
        { q: "Triangle angles sum?", options: ["180", "360", "90", "270"], answer: "180" },
        { q: "Next prime after 7?", options: ["11", "9", "13", "8"], answer: "11" },
        { q: "15 squared?", options: ["225", "125", "250", "215"], answer: "225" },
        { q: "8 / 0.5?", options: ["16", "4", "8", "2"], answer: "16" },
        { q: "Perimeter of square side 5?", options: ["20", "25", "15", "10"], answer: "20" },
        { q: "100 - 45 + 15?", options: ["70", "60", "80", "50"], answer: "70" }
    ],
    "Science": [
        { q: "Chemical symbol for water?", options: ["H2O", "CO2", "O2", "NaCl"], answer: "H2O" },
        { q: "Powerhouse of cell?", options: ["Mitochondria", "Nucleus", "Ribosome", "ER"], answer: "Mitochondria" },
        { q: "Gas plants absorb?", options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide" },
        { q: "Force pulling objects down?", options: ["Gravity", "Friction", "Magnetism", "Inertia"], answer: "Gravity" },
        { q: "State of matter of sun?", options: ["Plasma", "Solid", "Liquid", "Gas"], answer: "Plasma" },
        { q: "Speed of light (approx)?", options: ["300,000 km/s", "150,000 km/s", "100,000 km/s", "1,000,000 km/s"], answer: "300,000 km/s" },
        { q: "Boiling point of water (C)?", options: ["100", "90", "120", "80"], answer: "100" },
        { q: "Main organ of nervous system?", options: ["Brain", "Heart", "Lungs", "Liver"], answer: "Brain" },
        { q: "Closest star to Earth?", options: ["Sun", "Sirius", "Alpha Centauri", "Proxima Centauri"], answer: "Sun" },
        { q: "Process of liquid to gas?", options: ["Evaporation", "Condensation", "Melting", "Freezing"], answer: "Evaporation" }
    ]
};

let currentCategory = "";
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

function initApp() {
    const grid = document.getElementById('categories-grid');
    grid.innerHTML = "";
    
    Object.keys(quizData).forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-card';
        btn.innerText = category;
        btn.onclick = () => startQuiz(category);
        grid.appendChild(btn);
    });
}

function startQuiz(category) {
    currentCategory = category;
    currentQuestions = quizData[category];
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById('quiz-category-title').innerText = category;
    
    switchView(quizScreen);
    loadQuestion();
}

function loadQuestion() {
    const qData = currentQuestions[currentQuestionIndex];
    
    document.getElementById('quiz-progress').innerText = `Question ${currentQuestionIndex + 1}/${currentQuestions.length}`;
    document.getElementById('question-text').innerText = `${currentQuestionIndex + 1}. ${qData.q}`;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = "";
    
    const feedback = document.getElementById('feedback-message');
    feedback.style.display = 'none';
    feedback.className = '';
    document.getElementById('next-btn').style.display = 'none';

    qData.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = option;
        btn.onclick = () => selectAnswer(btn, option, qData.answer);
        optionsContainer.appendChild(btn);
    });
}

function selectAnswer(selectedBtn, selectedOption, correctAnswer) {
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(btn => btn.disabled = true);

    const feedback = document.getElementById('feedback-message');
    feedback.style.display = 'block';

    if (selectedOption === correctAnswer) {
        score++;
        selectedBtn.classList.add('correct');
        feedback.innerText = "Correct!";
        feedback.className = "feedback-correct";
    } else {
        selectedBtn.classList.add('wrong');
        feedback.innerHTML = `Wrong! The correct answer is: <strong>${correctAnswer}</strong>`;
        feedback.className = "feedback-wrong";
        
        allBtns.forEach(btn => {
            if (btn.innerText === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    document.getElementById('next-btn').style.display = 'block';
    
    if (currentQuestionIndex === currentQuestions.length - 1) {
        document.getElementById('next-btn').innerText = "Finish Quiz";
    } else {
        document.getElementById('next-btn').innerText = "Next Question";
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    switchView(resultsScreen);
    document.getElementById('final-score').innerText = `${score}/${currentQuestions.length}`;
    
    const msg = document.getElementById('result-message');
    if (score >= 8) msg.innerText = "Excellent Job! 🌟";
    else if (score >= 5) msg.innerText = "Good effort! 👍";
    else msg.innerText = "Keep practicing! 📚";
}

function goHome() {
    switchView(homeScreen);
}

function switchView(viewElement) {
    homeScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    viewElement.classList.add('active');
}

initApp();