// Banco de dados estático de questões
const questionsDB = [
    {
        id: 1,
        type: "Múltipla Escolha",
        title: "Qual é a definição correta de algoritmo?",
        description: "Escolha a alternativa que melhor define o conceito de algoritmo na ciência da computação.",
        options: [
            { letter: "A", text: "Um programa de computador escrito em linguagem de programação específica" },
            { letter: "B", text: "Uma sequência finita de instruções bem definidas para resolver um problema" },
            { letter: "C", text: "Um tipo de hardware usado para processamento de dados" },
            { letter: "D", text: "Uma ferramenta de design gráfico para criar interfaces" }
        ]
    },
    {
        id: 2,
        type: "Múltipla Escolha",
        title: "Qual estrutura de dados segue o princípio LIFO (Last In, First Out)?",
        description: "Selecione a estrutura de dados que implementa o comportamento LIFO.",
        options: [
            { letter: "A", text: "Fila (Queue)" },
            { letter: "B", text: "Pilha (Stack)" },
            { letter: "C", text: "Lista Encadeada (Linked List)" },
            { letter: "D", text: "Árvore Binária (Binary Tree)" }
        ]
    },
    {
        id: 3,
        type: "Dissertativa",
        title: "Explique o conceito de programação orientada a objetos.",
        description: "Descreva os principais conceitos da POO: encapsulamento, herança, polimorfismo e abstração.",
        options: []
    },
    {
        id: 4,
        type: "Múltipla Escolha",
        title: "Qual é a complexidade de tempo do algoritmo de busca binária?",
        description: "Considere uma lista ordenada de n elementos.",
        options: [
            { letter: "A", text: "O(n)" },
            { letter: "B", text: "O(log n)" },
            { letter: "C", text: "O(n²)" },
            { letter: "D", text: "O(1)" }
        ]
    },
    {
        id: 5,
        type: "Múltipla Escolha",
        title: "O que é SQL?",
        description: "Escolha a definição mais apropriada para SQL.",
        options: [
            { letter: "A", text: "Uma linguagem de marcação para páginas web" },
            { letter: "B", text: "Uma linguagem de consulta estruturada para banco de dados" },
            { letter: "C", text: "Um protocolo de rede para transferência de arquivos" },
            { letter: "D", text: "Um sistema operacional para servidores" }
        ]
    },
    {
        id: 6,
        type: "Dissertativa",
        title: "Descreva as diferenças entre GET e POST no protocolo HTTP.",
        description: "Explique quando usar cada método e suas principais diferenças.",
        options: []
    },
    {
        id: 7,
        type: "Múltipla Escolha",
        title: "Qual padrão de projeto é usado para criar objetos sem especificar suas classes concretas?",
        description: "Selecione o padrão de projeto correto.",
        options: [
            { letter: "A", text: "Singleton" },
            { letter: "B", text: "Observer" },
            { letter: "C", text: "Factory" },
            { letter: "D", text: "Decorator" }
        ]
    },
    {
        id: 8,
        type: "Múltipla Escolha",
        title: "O que significa o termo 'API'?",
        description: "Escolha a definição correta para API.",
        options: [
            { letter: "A", text: "Advanced Programming Interface" },
            { letter: "B", text: "Application Programming Interface" },
            { letter: "C", text: "Automated Process Integration" },
            { letter: "D", text: "Application Process Identifier" }
        ]
    },
    {
        id: 9,
        type: "Múltipla Escolha",
        title: "Qual protocolo é usado para transferência segura de dados na web?",
        description: "Selecione o protocolo de segurança web.",
        options: [
            { letter: "A", text: "HTTP" },
            { letter: "B", text: "FTP" },
            { letter: "C", text: "HTTPS" },
            { letter: "D", text: "SMTP" }
        ]
    },
    {
        id: 10,
        type: "Dissertativa",
        title: "Explique o que é um sistema de controle de versão e cite exemplos.",
        description: "Descreva a importância de sistemas de controle de versão no desenvolvimento de software.",
        options: []
    }
];

// Estado da aplicação
let currentQuestionIndex = 0;
let answers = {};
let timeRemaining = 6300; // 1h45min em segundos

// Elementos DOM
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const progressFill = document.getElementById('progress-fill');
const questionNum = document.getElementById('question-num');
const questionType = document.getElementById('question-type');
const questionTitle = document.getElementById('question-title');
const questionDescription = document.getElementById('question-description');
const answersContainer = document.getElementById('answers-container');
const essayContainer = document.getElementById('essay-container');
const essayAnswer = document.getElementById('essay-answer');
const charCount = document.getElementById('char-count');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const saveBtn = document.getElementById('save-btn');
const finishBtn = document.getElementById('finish-btn');
const questionGrid = document.getElementById('question-grid');
const notification = document.getElementById('notification');
const timerElement = document.getElementById('timer');
const finishModal = document.getElementById('finish-modal');
const cancelFinishBtn = document.getElementById('cancel-finish');
const confirmFinishBtn = document.getElementById('confirm-finish');

// Inicialização
function init() {
    totalQuestionsSpan.textContent = questionsDB.length;
    renderQuestion();
    renderQuestionGrid();
    startTimer();
    setupEventListeners();
}

// Renderizar questão atual
function renderQuestion() {
    const question = questionsDB[currentQuestionIndex];
    
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    questionNum.textContent = String(currentQuestionIndex + 1).padStart(2, '0');
    questionType.textContent = question.type;
    questionTitle.textContent = question.title;
    questionDescription.textContent = question.description;
    
    // Atualizar progresso
    const progress = ((currentQuestionIndex + 1) / questionsDB.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Renderizar tipo de resposta
    if (question.type === "Múltipla Escolha") {
        answersContainer.style.display = 'flex';
        essayContainer.style.display = 'none';
        renderMultipleChoice(question);
    } else {
        answersContainer.style.display = 'none';
        essayContainer.style.display = 'block';
        renderEssay(question);
    }
    
    // Atualizar botões
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === questionsDB.length - 1;
    
    // Atualizar grid de navegação
    updateQuestionGrid();
}

// Renderizar questão de múltipla escolha
function renderMultipleChoice(question) {
    answersContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const isChecked = answers[question.id] === option.letter;
        
        const optionDiv = document.createElement('div');
        optionDiv.className = 'answer-option';
        
        optionDiv.innerHTML = `
            <input type="radio" id="option${index + 1}" name="answer" value="${option.letter}" ${isChecked ? 'checked' : ''}>
            <label for="option${index + 1}">
                <span class="option-letter">${option.letter}</span>
                <span class="option-text">${option.text}</span>
            </label>
        `;
        
        answersContainer.appendChild(optionDiv);
    });
}

// Renderizar questão dissertativa
function renderEssay(question) {
    essayAnswer.value = answers[question.id] || '';
    updateCharCount();
}

// Atualizar contador de caracteres
function updateCharCount() {
    const count = essayAnswer.value.length;
    charCount.textContent = count;
    
    if (count > 1000) {
        charCount.style.color = 'var(--danger)';
    } else if (count > 800) {
        charCount.style.color = 'var(--warning)';
    } else {
        charCount.style.color = 'var(--primary)';
    }
}

// Renderizar grid de navegação
function renderQuestionGrid() {
    questionGrid.innerHTML = '';
    
    questionsDB.forEach((question, index) => {
        const btn = document.createElement('button');
        btn.className = 'question-btn';
        btn.textContent = index + 1;
        
        if (index === currentQuestionIndex) {
            btn.classList.add('active');
        }
        
        if (answers[question.id]) {
            btn.classList.add('answered');
        }
        
        btn.addEventListener('click', () => {
            currentQuestionIndex = index;
            renderQuestion();
        });
        
        questionGrid.appendChild(btn);
    });
}

// Atualizar grid de navegação
function updateQuestionGrid() {
    const buttons = questionGrid.querySelectorAll('.question-btn');
    buttons.forEach((btn, index) => {
        btn.classList.remove('active');
        if (index === currentQuestionIndex) {
            btn.classList.add('active');
        }
    });
}

// Salvar resposta
function saveAnswer() {
    const question = questionsDB[currentQuestionIndex];
    
    if (question.type === "Múltipla Escolha") {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (selected) {
            answers[question.id] = selected.value;
            showNotification('Resposta salva com sucesso!');
            renderQuestionGrid();
        } else {
            showNotification('Por favor, selecione uma alternativa!', 'warning');
        }
    } else {
        const essayText = essayAnswer.value.trim();
        if (essayText) {
            if (essayText.length > 1000) {
                showNotification('Texto excede o limite de 1000 caracteres!', 'error');
                return;
            }
            answers[question.id] = essayText;
            showNotification('Resposta salva com sucesso!');
            renderQuestionGrid();
        } else {
            showNotification('Por favor, escreva sua resposta!', 'warning');
        }
    }
}

// Mostrar notificação
function showNotification(message, type = 'success') {
    const notificationText = notification.querySelector('.notification-text');
    const notificationIcon = notification.querySelector('.notification-icon');
    
    notificationText.textContent = message;
    
    if (type === 'success') {
        notification.style.background = 'var(--success)';
        notificationIcon.textContent = '✓';
    } else if (type === 'warning') {
        notification.style.background = 'var(--warning)';
        notificationIcon.textContent = '⚠';
    } else if (type === 'error') {
        notification.style.background = 'var(--danger)';
        notificationIcon.textContent = '✕';
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Navegar para questão anterior
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

// Navegar para próxima questão
function nextQuestion() {
    if (currentQuestionIndex < questionsDB.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
}

// Timer
function startTimer() {
    setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateTimerDisplay();
        } else {
            showNotification('Tempo esgotado!', 'error');
            finishExam();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;
    
    timerElement.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    // Alerta quando faltam 5 minutos
    if (timeRemaining === 300) {
        showNotification('Atenção! Restam apenas 5 minutos!', 'warning');
    }
}

// Finalizar prova
function showFinishModal() {
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = questionsDB.length - answeredCount;
    
    const stats = finishModal.querySelectorAll('.stat-number');
    stats[0].textContent = answeredCount;
    stats[1].textContent = unansweredCount;
    
    finishModal.classList.add('show');
}

function hideFinishModal() {
    finishModal.classList.remove('show');
}

function finishExam() {
    hideFinishModal();
    
    const answeredCount = Object.keys(answers).length;
    const totalQuestions = questionsDB.length;
    
    alert(`Prova finalizada!\n\nQuestões respondidas: ${answeredCount}/${totalQuestions}\n\nObrigado por participar!`);
    
    console.log('Respostas:', answers);
}

// Event Listeners
function setupEventListeners() {
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    saveBtn.addEventListener('click', saveAnswer);
    finishBtn.addEventListener('click', showFinishModal);
    cancelFinishBtn.addEventListener('click', hideFinishModal);
    confirmFinishBtn.addEventListener('click', finishExam);
    
    // Contador de caracteres para questões dissertativas
    essayAnswer.addEventListener('input', updateCharCount);
    
    // Fechar modal ao clicar fora
    finishModal.addEventListener('click', (e) => {
        if (e.target === finishModal) {
            hideFinishModal();
        }
    });
    
    // Atalhos do teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
            previousQuestion();
        } else if (e.key === 'ArrowRight' && !nextBtn.disabled) {
            nextQuestion();
        } else if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            saveAnswer();
        }
    });
}

// Iniciar aplicação
init();