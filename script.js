document.addEventListener('DOMContentLoaded', () => {
    // --- BIẾN VÀ HẰNG SỐ ---

    // Ngân hàng câu hỏi: Thêm thuộc tính 'special'
    const questions = [
        { q: "Từ nào sau đây là từ đơn?", a: [{ t: "Sách vở", c: false }, { t: "Ăn", c: true }, { t: "Bàn ghế", c: false }, { t: "Tươi tốt", c: false }] },
        { q: "'Non nước' là loại từ gì?", a: [{ t: "Từ đơn", c: false }, { t: "Từ ghép", c: true }, { t: "Từ láy", c: false }, { t: "Từ đơn và từ ghép", c: false }] },
        { q: "Trong các từ sau, từ nào là từ phức?", a: [{ t: "Cây", c: false }, { t: "Nhà", c: false }, { t: "Học tập", c: true }, { t: "Ngủ", c: false }] },
        { q: "Dòng nào dưới đây chỉ gồm các từ ghép?", a: [{ t: "Xinh đẹp, đi đứng, hoa hồng", c: true }, { t: "Lung linh, thật thà, bàn", c: false }, { t: "Ăn, uống, suy nghĩ", c: false }, { t: "Sạch sẽ, nhà cửa, múa", c: false }] },
        { q: "Từ 'xanh ngắt' thuộc loại từ ghép nào?", a: [{ t: "Từ ghép đẳng lập", c: false }, { t: "Từ ghép chính phụ", c: true }, { t: "Từ láy", c: false }, { t: "Từ đơn đa âm tiết", c: false }], special: true }, // CÂU HỎI ĐẶC BIỆT
        { q: "Tìm từ không cùng nhóm với các từ còn lại.", a: [{ t: "Quần áo", c: false }, { t: "Sách vở", c: false }, { t: "Vui vẻ", c: true }, { t: "Xe cộ", c: false }] },
        { q: "Trong câu 'Bạn Lan rất chăm chỉ học hành.', có bao nhiêu từ ghép?", a: [{ t: "Một từ", c: false }, { t: "Hai từ", c: true }, { t: "Ba từ", c: false }, { t: "Không có từ nào", c: false }], special: true }, // CÂU HỎI ĐẶC BIỆT
        { q: "Từ nào sau đây không phải là từ phức?", a: [{ t: "Mơ mộng", c: false }, { t: "Xinh xắn", c: false }, { t: "Chạy", c: true }, { t: "Thầy cô", c: false }] },
        { q: "Từ 'bà ngoại' là...", a: [{ t: "Từ đơn", c: false }, { t: "Từ ghép chính phụ", c: true }, { t: "Từ ghép đẳng lập", c: false }, { t: "Từ láy", c: false }], special: true }, // CÂU HỎI ĐẶC BIỆT
        { q: "Yếu tố 'gia' trong từ 'gia đình' có nghĩa là nhà. Vậy 'gia đình' là loại từ gì?", a: [{ t: "Từ mượn", c: false }, { t: "Từ ghép", c: true }, { t: "Từ láy", c: false }, { t: "Từ đơn", c: false }] },
    ];

    // Lấy các phần tử DOM
    const screens = {
        start: document.getElementById('start-screen'),
        spinner: document.getElementById('spinner-screen'),
        game: document.getElementById('game-screen'),
        end: document.getElementById('end-screen')
    };
    const startBtn = document.getElementById('start-btn');
    const spinBtn = document.getElementById('spin-btn');
    const spinner = document.getElementById('spinner');
    const questionGrid = document.getElementById('question-grid');
    const hoamiScoreEl = document.getElementById('hoami-score');
    const soncaScoreEl = document.getElementById('sonca-score');
    const currentPlayerText = document.getElementById('current-player-text');
    const questionModal = document.getElementById('question-modal');
    const questionText = document.getElementById('question-text');
    const answerButtons = document.getElementById('answer-buttons');
    const winnerText = document.getElementById('winner-text');
    const finalHoamiScoreEl = document.getElementById('final-hoami-score');
    const finalSoncaScoreEl = document.getElementById('final-sonca-score');
    const playAgainBtn = document.getElementById('play-again-btn');

    // Trạng thái game
    let scores = { "Họa Mi": 0, "Sơn Ca": 0 };
    let currentPlayer;
    let answeredQuestions = 0;
    let questionData = JSON.parse(JSON.stringify(questions)); // Tạo bản sao để sửa đổi

    // --- CÁC HÀM XỬ LÝ GAME ---

    function showScreen(screenName) {
        for (const key in screens) {
            screens[key].classList.remove('active');
        }
        screens[screenName].classList.add('active');
    }

    function startGame() {
        showScreen('spinner');
    }

    function spinWheel() {
        spinBtn.disabled = true;
        const randomSpins = Math.floor(Math.random() * 5) + 3;
        const randomStop = Math.random() * 360;
        const totalRotation = randomSpins * 360 + randomStop;

        spinner.style.transform = `rotate(${totalRotation}deg)`;

        setTimeout(() => {
            const finalRotation = totalRotation % 360;
            const startingTeam = (finalRotation >= 0 && finalRotation < 180) ? "Sơn Ca" : "Họa Mi";
            alert(`Vòng xoay đã dừng! Đội ${startingTeam} được đi trước.`);
            currentPlayer = startingTeam;
            setupGameScreen();
        }, 4100);
    }
    
    function setupGameScreen() {
        showScreen('game');
        updateTurnIndicator();
        renderQuestionGrid();
    }

    function updateTurnIndicator() {
        currentPlayerText.textContent = currentPlayer;
        const hoamiBoard = document.getElementById('hoami-score-board');
        const soncaBoard = document.getElementById('sonca-score-board');
        if (currentPlayer === 'Họa Mi') {
            hoamiBoard.style.border = '4px solid #e74c3c';
            soncaBoard.style.border = 'none';
        } else {
            soncaBoard.style.border = '4px solid #e74c3c';
            hoamiBoard.style.border = 'none';
        }
    }

    function renderQuestionGrid() {
        questionGrid.innerHTML = '';
        questionData.forEach((question, index) => {
            const button = document.createElement('button');
            button.classList.add('question-btn');
            button.textContent = index + 1;
            button.dataset.index = index;

            // **THÊM MỚI**: Thêm class 'special' nếu là câu hỏi đặc biệt
            if (question.special) {
                button.classList.add('special');
            }

            if (question.answered) {
                button.classList.add('answered');
                button.disabled = true;
            }
            button.addEventListener('click', () => showQuestion(index));
            questionGrid.appendChild(button);
        });
    }

    function showQuestion(index) {
        if (questionData[index].answered) return;
        
        const q = questionData[index];
        // **THÊM MỚI**: Hiển thị thông báo nếu là câu hỏi đặc biệt
        if (q.special) {
            questionText.innerHTML = `⭐ CÂU HỎI ĐẶC BIỆT (+20 ĐIỂM) ⭐<br>Câu ${index + 1}: ${q.q}`;
        } else {
            questionText.textContent = `Câu ${index + 1}: ${q.q}`;
        }
        
        answerButtons.innerHTML = '';
        
        q.a.forEach(answer => {
            const button = document.createElement('button');
            button.classList.add('answer-btn');
            button.textContent = answer.t;
            button.addEventListener('click', (e) => selectAnswer(e, index, answer.c));
            answerButtons.appendChild(button);
        });

        questionModal.classList.add('active');
    }

    function selectAnswer(event, questionIndex, isCorrect) {
        const buttons = answerButtons.querySelectorAll('button');
        buttons.forEach(btn => btn.disabled = true);

        const clickedButton = event.target;
        questionData[questionIndex].answered = true;
        answeredQuestions++;
        
        const isSpecial = questionData[questionIndex].special;

        if (isCorrect) {
            // **CẬP NHẬT LOGIC**: Cộng 20 điểm cho câu đặc biệt, 10 điểm cho câu thường
            const points = isSpecial ? 20 : 10;
            scores[currentPlayer] += points;
            clickedButton.classList.add('correct');
        } else {
            scores[currentPlayer] -= 5; // Giữ nguyên điểm phạt
            clickedButton.classList.add('incorrect');
            const correctButton = Array.from(buttons).find(btn => {
                const answerText = btn.textContent;
                return questionData[questionIndex].a.find(a => a.t === answerText).c;
            });
            correctButton.classList.add('correct');
        }

        updateScoreDisplay();

        setTimeout(() => {
            questionModal.classList.remove('active');
            switchTurn();
            renderQuestionGrid();
            if (answeredQuestions === questions.length) {
                endGame();
            }
        }, 2000);
    }

    function updateScoreDisplay() {
        hoamiScoreEl.textContent = `${scores['Họa Mi']} điểm`;
        soncaScoreEl.textContent = `${scores['Sơn Ca']} điểm`;
    }

    function switchTurn() {
        currentPlayer = (currentPlayer === 'Họa Mi') ? 'Sơn Ca' : 'Họa Mi';
        updateTurnIndicator();
    }
    
    function endGame() {
        showScreen('end');
        if (scores['Họa Mi'] > scores['Sơn Ca']) {
            winnerText.textContent = 'ĐỘI HỌA MI CHIẾN THẮNG! 🐦';
        } else if (scores['Sơn Ca'] > scores['Họa Mi']) {
            winnerText.textContent = 'ĐỘI SƠN CA CHIẾN THẮNG! 🐧';
        } else {
            winnerText.textContent = 'HÒA NHAU! CẢ HAI ĐỘI ĐỀU XUẤT SẮC!';
        }
        finalHoamiScoreEl.textContent = scores['Họa Mi'];
        finalSoncaScoreEl.textContent = scores['Sơn Ca'];
    }

    function resetGame() {
        scores = { "Họa Mi": 0, "Sơn Ca": 0 };
        currentPlayer = undefined;
        answeredQuestions = 0;
        questionData = JSON.parse(JSON.stringify(questions));
        updateScoreDisplay();
        spinBtn.disabled = false;
        spinner.style.transform = 'rotate(0deg)';
        showScreen('start');
    }

    // --- GẮN SỰ KIỆN ---
    startBtn.addEventListener('click', startGame);
    spinBtn.addEventListener('click', spinWheel);
    playAgainBtn.addEventListener('click', resetGame);
});