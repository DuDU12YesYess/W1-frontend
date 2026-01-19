// DOM Elements
const questionsContainer = document.getElementById('questionsContainer');
const addQuestionBtn = document.getElementById('addQuestionBtn');
const backBtn = document.getElementById('backBtn');
const questionthing = document.getElementById('questionthing');
const title = document.getElementById('title');
const questionForm = document.getElementById('questionForm');
const questionTitleInput = document.getElementById('questionTitle');
const cancelBtn = document.getElementById('cancelBtn');
const saveBtn = document.getElementById('saveBtn');

// Data
let questions = [];
let editingIndex = -1; 

loadQuestions();
renderQuestions();

addQuestionBtn.addEventListener('click', openAdd);
backBtn.addEventListener('click', goBackToMenu);
cancelBtn.addEventListener('click', close);
questionForm.addEventListener('submit', saveQuestion);

// Functions
function loadQuestions() {
    const savedQuestions = localStorage.getItem('questionBank');
    questions = savedQuestions ? JSON.parse(savedQuestions) : getDefaultQuestions();
    saveQuestions();
}

function getDefaultQuestions() {
    return [
        {
            title: "What does HTML stand for?",
            choiceA: "Hi Thierry More Laught",
            choiceB: "How To move Left",
            choiceC: "Ho Theary Missed the Laundry!",
            choiceD: "Hypertext Markup Language",
            correct: "D"
        },
        {
            title: "What does CSS stand for?",
            choiceA: "Cisco and Super Start",
            choiceB: "Ci So Sa",
            choiceC: "Cascading Style Sheets",
            choiceD: "I don't know!",
            correct: "C"
        },
        {
            title: "What does JS stand for?",
            choiceA: "Junior stars",
            choiceB: "Justing Star",
            choiceC: "Javascript",
            choiceD: "RonanScript",
            correct: "C"
        }
    ];
}

function saveQuestions() {
    localStorage.setItem('questionBank', JSON.stringify(questions));
}

function renderQuestions() {
    questionsContainer.innerHTML = '';
    
    if (questions.length === 0) {
        questionsContainer.innerHTML = '<p style="text-align: center; color: #666;">No questions yet. Click "Add New Question" to create one!</p>';
        return;
    }
    
    questions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'question-item';
        
        const answersHtml = `
            <div class="answers-list">
                <div class="answer-item ${question.correct === 'A' ? 'correct' : ''}">
                    <strong>A:</strong> ${question.choiceA}
                </div>
                <div class="answer-item ${question.correct === 'B' ? 'correct' : ''}">
                    <strong>B:</strong> ${question.choiceB}
                </div>
                <div class="answer-item ${question.correct === 'C' ? 'correct' : ''}">
                    <strong>C:</strong> ${question.choiceC}
                </div>
                <div class="answer-item ${question.correct === 'D' ? 'correct' : ''}">
                    <strong>D:</strong> ${question.choiceD}
                </div>
            </div>
        `;
        
        questionElement.innerHTML = `
            <div class="question-header">
                <div class="question-title">${question.title}</div>
                <div class="question-actions">
                    <button class="edit-btn" data-index="${index}">Edit</button>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </div>
            </div>
            ${answersHtml}
        `;
        
        questionsContainer.appendChild(questionElement);
    });
    
    // Add event listeners to edit and delete buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            openEdit(index);
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            deleteQuestion(index);
        });
    });
}

function openAdd() {
    editingIndex = -1;
    title.textContent = 'Create New Question';
    saveBtn.textContent = 'Create';
    
    // Clear form
    questionTitleInput.value = '';
    document.querySelectorAll('.answer-text').forEach(input => {
        input.value = '';
    });
    
    // Clear radio buttons
    document.querySelectorAll('input[name="correctAnswer"]').forEach(radio => {
        radio.checked = false;
    });
    
    questionthing.style.display = 'flex';
}

function openEdit(index) {
    editingIndex = index;
    const question = questions[index];
    
    if (!question) {
        console.error('Question not found at index:', index);
        return;
    }
    
    title.textContent = 'Edit Question';
    saveBtn.textContent = 'Save Changes';
    
    questionTitleInput.value = question.title || '';
    document.querySelector('.answer-text[data-letter="A"]').value = question.choiceA || '';
    document.querySelector('.answer-text[data-letter="B"]').value = question.choiceB || '';
    document.querySelector('.answer-text[data-letter="C"]').value = question.choiceC || '';
    document.querySelector('.answer-text[data-letter="D"]').value = question.choiceD || '';
    
    const correctRadio = document.querySelector(`input[name="correctAnswer"][value="${question.correct}"]`);
    if (correctRadio) {
        correctRadio.checked = true;
    }
    
    questionthing.style.display = 'flex';
}

function close() {
    questionthing.style.display = 'none';
    questionForm.reset();
}

function saveQuestion(e) {
    e.preventDefault();
    
    const questionTitle = questionTitleInput.value.trim();
    const choiceA = document.querySelector('.answer-text[data-letter="A"]').value.trim();
    const choiceB = document.querySelector('.answer-text[data-letter="B"]').value.trim();
    const choiceC = document.querySelector('.answer-text[data-letter="C"]').value.trim();
    const choiceD = document.querySelector('.answer-text[data-letter="D"]').value.trim();
    
    const correctRadio = document.querySelector('input[name="correctAnswer"]:checked');
    if (!correctRadio) {
        alert('Please select a correct answer!');
        return;
    }
    const correct = correctRadio.value;
    
    if (!questionTitle || !choiceA || !choiceB || !choiceC || !choiceD) {
        alert('Please fill in all fields!');
        return;
    }
  
    const question = {
        title: questionTitle,  
        choiceA,
        choiceB,
        choiceC,
        choiceD,
        correct
    };

    if (editingIndex === -1) {
        questions.push(question);
    } else {
        questions[editingIndex] = question;
    }
    
    saveQuestions();
    renderQuestions();
    close();
}
function deleteQuestion(index) {
    if (confirm('Are you sure you want to delete this question?')) {
        questions.splice(index, 1);
        saveQuestions();
        renderQuestions();
    }
}

function goBackToMenu() {
    window.location.href = "../index.html";
}


window.addEventListener('click', (e) => {
    if (e.target === questionthing) {
        close();
    }
});