let quizData = [
    {
        question: "What is 10 + 10?",
        options: ["10", "20", "30"],
        correct: 1
    }
];

function showInterface(type) {
    const creator = document.getElementById('creator-interface');
    const player = document.getElementById('player-interface');
    const tabAdd = document.getElementById('tab-add');
    const tabTake = document.getElementById('tab-take');

    if (type === 'creator') {
        creator.style.display = 'block';
        player.style.display = 'none';
        tabAdd.classList.add('active');
        tabTake.classList.remove('active');
    } else {
        creator.style.display = 'none';
        player.style.display = 'block';
        tabTake.classList.add('active');
        tabAdd.classList.remove('active');
        renderQuiz(); 
    }
}

function saveQuestion() {
    const q = document.getElementById('quest-input');
    const opts = [
        document.getElementById('opt1'), 
        document.getElementById('opt2'), 
        document.getElementById('opt3')
    ];
    const correct = parseInt(document.getElementById('correct-idx').value);

    if (q.value && opts.every(o => o.value.trim() !== "")) {
        quizData.push({
            question: q.value,
            options: opts.map(o => o.value),
            correct: correct
        });

        const msg = document.getElementById('msg');
        msg.innerText = "✓ Question Added Successfully";
        
        q.value = ""; 
        opts.forEach(o => o.value = "");
        setTimeout(() => msg.innerText = "", 2000);
    } else {
        alert("Please fill in the question and all three options!");
    }
}

function renderQuiz() {
    const grid = document.getElementById('quiz-grid');
    const footer = document.getElementById('quiz-footer');

    if (quizData.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 100px; opacity:0.4;">
                            <h2>The quiz library is currently empty.</h2>
                            <p>Head over to the "Create" tab to add questions.</p>
                          </div>`;
        footer.innerHTML = "";
        return;
    }

    footer.innerHTML = `<button class="action-btn submit-btn" onclick="checkAnswers()">Submit All Answers</button>`;
   
    grid.innerHTML = quizData.map((q, idx) => `
        <div class="collapsible" id="q-container-${idx}">
            <div class="collapsible-header" onclick="toggleCollapsible(${idx})">
                <span>QUESTION #${idx + 1}</span>
            </div>
            <div class="collapsible-content">
                <p style="margin:0 0 15px 0; font-weight:800; font-size:1.2rem; color:#1e293b;">${q.question}</p>
                ${q.options.map((opt, oIdx) => `
                    <div class="option-row" onclick="selectOption(this, ${idx}, ${oIdx})">
                        <input type="radio" name="q${idx}" value="${oIdx}" style="cursor:pointer;">
                        <label style="margin-left:12px; cursor:pointer; font-weight:600; width:100%;">${opt}</label>
                    </div>
                `).join('')}
                <div id="feedback-${idx}"></div>
            </div>
        </div>
    `).join('');
}

function selectOption(row, qIdx, oIdx) {
    const radio = row.querySelector('input');
    if (!radio.disabled) {
        radio.checked = true;
    }
}

function toggleCollapsible(idx) {
    document.getElementById(`q-container-${idx}`).classList.toggle('active');
}

function checkAnswers() {
    let score = 0;
    
    quizData.forEach((q, idx) => {
        const selected = document.querySelector(`input[name="q${idx}"]:checked`);
        const feedback = document.getElementById(`feedback-${idx}`);
        const container = document.getElementById(`q-container-${idx}`);

        container.classList.add('active');

        if (selected && parseInt(selected.value) === q.correct) {
            score++;
            feedback.innerHTML = `<p style="color:var(--success); font-weight:800; margin-top:15px; font-size:0.9rem;">✓ CORRECT</p>`;
        } else {
            feedback.innerHTML = `<p style="color:var(--danger); font-weight:800; margin-top:15px; font-size:0.9rem;">✗ ANSWER: ${q.options[q.correct]}</p>`;
        }
    });

    const allInputs = document.querySelectorAll('input[type="radio"]');
    allInputs.forEach(input => input.disabled = true);
    
    const allRows = document.querySelectorAll('.option-row');
    allRows.forEach(row => {
        row.style.pointerEvents = 'none'; 
        row.style.opacity = '0.7'; 
    });

    document.getElementById('quiz-footer').innerHTML = `
        <div class="score-display">Result: ${score} / ${quizData.length}</div>
        <button class="action-btn retake-btn" onclick="renderQuiz()">Restart Quiz</button>
    `;
    
    document.querySelector('.scroll-area').scrollTo({top: 0, behavior: 'smooth'});
}