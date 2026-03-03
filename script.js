// ===== CONFIGURAÇÕES INICIAIS =====
document.addEventListener('DOMContentLoaded', () => {
    initSplashScreen();
    initCustomCursor();
    initParticles();
    initFallingFlowers();
    initStars();
    initTypingEffect();
    initTimeCounter();
    initReasons();
    initGallery();
    initSlideshow();
    initMemoryGame();
    initQuiz();
    initHeartGame();
    initPianoGame();
    initScrollAnimations();
    initMusicControl();
    
    // Inicializar modais após o conteúdo estar visível
    setTimeout(() => {
        initModals();
    }, 5000);
});

// ===== TELA INICIAL =====
function initSplashScreen() {
    setTimeout(() => {
        document.getElementById('splash-screen').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
    }, 4500);
}

// ===== CURSOR PERSONALIZADO =====
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });
}

// ===== PARTÍCULAS =====
function initParticles() {
    const container = document.getElementById('particles');
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        container.appendChild(particle);
    }
}

// ===== FLORES CAINDO =====
function initFallingFlowers() {
    const container = document.getElementById('falling-flowers');
    const flowers = ['🌸', '🌺', '🌹', '🌷', '💐', '🌼'];
    
    setInterval(() => {
        const flower = document.createElement('div');
        flower.className = 'flower';
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.left = Math.random() * 100 + '%';
        flower.style.animationDuration = (Math.random() * 5 + 5) + 's';
        container.appendChild(flower);
        
        setTimeout(() => flower.remove(), 10000);
    }, 2000);
}

// ===== ESTRELAS =====
function initStars() {
    const container = document.getElementById('stars');
    
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        container.appendChild(star);
    }
}

// ===== EFEITO DE DIGITAÇÃO =====
function initTypingEffect() {
    const phrases = [
        'Você é a razão do meu sorriso... 😊',
        'Mesmo à distância, você está no meu coração... ✨',
        'Nosso amor virtual é real e verdadeiro... 💓',
        'Você é meu sonho realizado... 🌟',
        'Te amar online é a melhor coisa que me aconteceu... 💜',
        'Mal posso esperar para te conhecer pessoalmente... 💕'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing-text');
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

// ===== CONTADOR DE TEMPO =====
function initTimeCounter() {
    // Data de início do relacionamento - 21/12/2025 às 11:56
    const startDate = new Date('2025-12-21T11:56:00');
    
    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
    
    updateCounter();
    setInterval(updateCounter, 1000);
}

// ===== 15 MOTIVOS =====
function initReasons() {
    const reasons = [
        'Seu sorriso virtual ilumina meu dia',
        'Você me entende como ninguém',
        'Nossas conversas são incríveis',
        'Você me faz querer ser melhor',
        'Sua risada é contagiante',
        'Você é minha melhor amiga',
        'Seus olhos são hipnotizantes',
        'Você me apoia em tudo',
        'Sua bondade me inspira',
        'Você é única e especial',
        'Me faz sentir amado mesmo à distância',
        'Compartilhamos sonhos juntos',
        'Você é minha paz',
        'Me aceita como eu sou',
        'Nosso amor é real, mesmo online'
    ];
    
    const grid = document.getElementById('reasons-grid');
    
    reasons.forEach((reason, index) => {
        const card = document.createElement('div');
        card.className = 'reason-card scroll-reveal';
        card.innerHTML = `
            <div class="reason-number">${index + 1}</div>
            <div class="reason-text">${reason}</div>
        `;
        grid.appendChild(card);
    });
}

// ===== GALERIA =====
function initGallery() {
    // INSTRUÇÕES: Substitua 'foto1.jpeg', 'foto2.jpeg', etc. pelos nomes das suas fotos
    // Coloque as fotos dela na mesma pasta do index.html
    const images = [
        { url: 'foto1.jpeg', caption: 'Seu sorriso ilumina meu dia 💜' },
        { url: 'foto2.jpeg', caption: 'A mais linda do mundo ✨' },
        { url: 'foto3.jpeg', caption: 'Meu amor virtual 💕' },
        { url: 'foto4.jpeg', caption: 'Você é perfeita 🌹' },
        { url: 'foto5.jpeg', caption: 'Minha princesa 🌟' },
        { url: 'foto6.jpeg', caption: 'Te amo tanto 💖' },
        { url: 'foto7.jpeg', caption: 'Meu sonho realizado 💫' },
        { url: 'foto8.jpeg', caption: 'A dona do meu coração 😊' },
        { url: 'foto9.jpeg', caption: 'Minha razão de sorrir 💜' },
        { url: 'foto10.jpeg', caption: 'Para sempre minha 🌸' },
        { url: 'foto11.jpeg', caption: 'Nosso amor é real 🌈' },
        { url: 'foto12.jpeg', caption: 'Amor verdadeiro 💗' },
        { url: 'foto13.jpeg', caption: 'Você é tudo pra mim 🌺' },
        { url: 'foto14.jpeg', caption: 'Minha vida 🌷' },
        { url: 'foto15.jpeg', caption: 'Te amo infinitamente 💝' },
        { url: 'foto16.jpeg', caption: 'Meu amor eterno 💞' }
    ];
    
    const grid = document.getElementById('gallery-grid');
    
    images.forEach((img, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item scroll-reveal';
        item.innerHTML = `
            <img src="${img.url}" alt="Imagem ${index + 1}">
            <div class="gallery-caption">${img.caption}</div>
        `;
        
        item.addEventListener('click', () => openImageModal(img.url, img.caption));
        grid.appendChild(item);
    });
}

// ===== SLIDESHOW =====
let currentSlide = 0;

function initSlideshow() {
    // INSTRUÇÕES: Substitua pelos nomes das fotos dela para o slideshow
    const images = [
        { url: 'foto1.jpeg', caption: 'Você é a mais linda 💜' },
        { url: 'foto2.jpeg', caption: 'Meu amor virtual ✨' },
        { url: 'foto3.jpeg', caption: 'Te amo tanto 💕' },
        { url: 'foto4.jpeg', caption: 'Minha princesa 🌹' },
        { url: 'foto5.jpeg', caption: 'Para sempre minha 🌟' },
        { url: 'foto6.jpeg', caption: 'Perfeita demais 💖' },
        { url: 'foto7.jpeg', caption: 'Meu sonho 💫' },
        { url: 'foto8.jpeg', caption: 'Linda demais 😊' }
    ];
    
    const container = document.getElementById('slideshow');
    
    images.forEach((img, index) => {
        const slide = document.createElement('div');
        slide.className = 'slide' + (index === 0 ? ' active' : '');
        slide.innerHTML = `
            <img src="${img.url}" alt="Slide ${index + 1}">
            <div class="slide-caption">${img.caption}</div>
        `;
        container.appendChild(slide);
    });
    
    document.getElementById('prev-slide').addEventListener('click', () => changeSlide(-1));
    document.getElementById('next-slide').addEventListener('click', () => changeSlide(1));
    
    // Auto-play
    setInterval(() => changeSlide(1), 5000);
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    slides[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

// ===== JOGO DA MEMÓRIA =====
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

function initMemoryGame() {
    const symbols = ['💜', '💖', '💕', '💗', '💓', '💝', '💘', '💞'];
    const cards = [...symbols, ...symbols];
    shuffleArray(cards);
    
    const gameContainer = document.getElementById('memory-game');
    
    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        card.addEventListener('click', flipCard);
        gameContainer.appendChild(card);
        memoryCards.push(card);
    });
    
    document.getElementById('reset-memory').addEventListener('click', resetMemoryGame);
}

function flipCard() {
    if (flippedCards.length >= 2 || this.classList.contains('flipped')) return;
    
    this.classList.add('flipped');
    this.textContent = this.dataset.symbol;
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 800);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.symbol === card2.dataset.symbol) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        
        if (matchedPairs === 8) {
            setTimeout(() => {
                alert('Parabéns! Você completou o jogo! 💜');
                launchConfetti();
            }, 500);
        }
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.textContent = '';
        card2.textContent = '';
    }
    
    flippedCards = [];
}

function resetMemoryGame() {
    memoryCards.forEach(card => {
        card.classList.remove('flipped', 'matched');
        card.textContent = '';
    });
    flippedCards = [];
    matchedPairs = 0;
    
    const symbols = memoryCards.map(card => card.dataset.symbol);
    shuffleArray(symbols);
    memoryCards.forEach((card, index) => {
        card.dataset.symbol = symbols[index];
    });
}

// ===== QUIZ ROMÂNTICO =====
function initQuiz() {
    const questions = [
        {
            question: 'Quem ama mais?',
            options: ['Eu', 'Você', 'Amamos igual 💜'],
            correct: 2
        },
        {
            question: 'Qual é nosso jogo favorito?',
            options: ['Valorant', 'CS2', 'Fortnite'],
            correct: 0
        },
        {
            question: 'O que mais amamos fazer juntos?',
            options: ['Conversar', 'Jogar juntos', 'Tudo! 💖'],
            correct: 2
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    const container = document.getElementById('quiz-container');
    
    function showQuestion() {
        if (currentQuestion >= questions.length) {
            container.innerHTML = `
                <div class="quiz-result">
                    Você acertou ${score} de ${questions.length}! 💜
                    <br><br>
                    <button class="neon-button" onclick="location.reload()">Jogar Novamente</button>
                </div>
            `;
            if (score === questions.length) {
                launchConfetti();
            }
            return;
        }
        
        const q = questions[currentQuestion];
        container.innerHTML = `
            <div class="quiz-question">${q.question}</div>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <button class="quiz-option" onclick="checkAnswer(${i})">${opt}</button>
                `).join('')}
            </div>
        `;
    }
    
    window.checkAnswer = function(selected) {
        if (selected === questions[currentQuestion].correct) {
            score++;
        }
        currentQuestion++;
        showQuestion();
    };
    
    showQuestion();
}

// ===== JOGO CAÇA CORAÇÕES =====
let heartGameActive = false;
let heartGameScore = 0;
let heartGameTime = 30;

function initHeartGame() {
    document.getElementById('start-heart-game').addEventListener('click', startHeartGame);
}

function startHeartGame() {
    if (heartGameActive) return;
    
    heartGameActive = true;
    heartGameScore = 0;
    heartGameTime = 30;
    
    document.getElementById('game-score').textContent = heartGameScore;
    document.getElementById('game-time').textContent = heartGameTime;
    
    const gameContainer = document.getElementById('heart-game');
    gameContainer.innerHTML = '';
    
    const heartInterval = setInterval(() => {
        if (!heartGameActive) {
            clearInterval(heartInterval);
            return;
        }
        
        const heart = document.createElement('div');
        heart.className = 'game-heart';
        heart.textContent = '💜';
        heart.style.left = Math.random() * 90 + '%';
        heart.style.top = Math.random() * 90 + '%';
        
        heart.addEventListener('click', () => {
            heartGameScore++;
            document.getElementById('game-score').textContent = heartGameScore;
            heart.remove();
        });
        
        gameContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 2000);
    }, 800);
    
    const timeInterval = setInterval(() => {
        heartGameTime--;
        document.getElementById('game-time').textContent = heartGameTime;
        
        if (heartGameTime <= 0) {
            clearInterval(timeInterval);
            clearInterval(heartInterval);
            heartGameActive = false;
            gameContainer.innerHTML = `<div style="color: white; font-size: 2rem; text-align: center; padding-top: 150px;">Fim de jogo! Pontuação: ${heartGameScore} 💜</div>`;
            launchConfetti();
        }
    }, 1000);
}

// ===== JOGO DE PIANO =====
let pianoGameActive = false;
let pianoScore = 0;
let pianoCombo = 0;
let pianoHits = 0;
let pianoTotal = 0;
let pianoNotes = [];
let pianoAudio = null;
let pianoNoteInterval = null;
let pianoNoteId = 0;

// Configuração do jogo
const PIANO_NOTE_SPEED = 2000; // 2 segundos para cair
const PIANO_NOTE_FREQUENCY = 600; // Nova nota a cada 600ms

const songs = [
    {
        name: 'Música 1',
        file: 'musica1.mp3'
    },
    {
        name: 'Música 2',
        file: 'musica2.mp3'
    },
    {
        name: 'Música 3',
        file: 'musica3.mp3'
    }
];

function initPianoGame() {
    document.getElementById('start-piano-game').addEventListener('click', startPianoGame);
    
    // Teclas do piano (desktop)
    document.addEventListener('keydown', handlePianoKey);
    
    // Touch nas colunas (mobile e desktop)
    document.querySelectorAll('.piano-lane').forEach(lane => {
        // Touch events
        lane.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const laneIndex = parseInt(lane.dataset.lane);
            handlePianoInput(laneIndex);
        });
        
        // Click events
        lane.addEventListener('mousedown', (e) => {
            e.preventDefault();
            const laneIndex = parseInt(lane.dataset.lane);
            handlePianoInput(laneIndex);
        });
    });
}

function startPianoGame() {
    if (pianoGameActive) return;
    
    pianoGameActive = true;
    pianoScore = 0;
    pianoCombo = 0;
    pianoHits = 0;
    pianoTotal = 0;
    pianoNotes = [];
    pianoNoteId = 0;
    
    const songIndex = parseInt(document.getElementById('song-select').value);
    const selectedSong = songs[songIndex];
    
    document.getElementById('piano-score').textContent = pianoScore;
    document.getElementById('piano-combo').textContent = pianoCombo;
    document.getElementById('piano-hits').textContent = pianoHits;
    document.getElementById('piano-total').textContent = pianoTotal;
    document.getElementById('piano-result').textContent = '';
    
    // Limpar notas anteriores
    document.querySelectorAll('.piano-note').forEach(note => note.remove());
    
    // Tocar música
    pianoAudio = new Audio(selectedSong.file);
    pianoAudio.play().catch(() => {
        console.log('Música não encontrada, continuando sem áudio');
    });
    
    // Detectar quando a música termina
    pianoAudio.addEventListener('ended', () => {
        stopPianoGame();
    });
    
    // Fallback: parar após 3 minutos se houver erro
    pianoAudio.addEventListener('error', () => {
        setTimeout(() => {
            stopPianoGame();
        }, 180000);
    });
    
    // Gerar notas continuamente
    pianoNoteInterval = setInterval(() => {
        if (!pianoGameActive) return;
        
        // Gerar nota aleatória em uma das 4 colunas
        const randomLane = Math.floor(Math.random() * 4);
        createPianoNote(randomLane);
        pianoTotal++;
        document.getElementById('piano-total').textContent = pianoTotal;
    }, PIANO_NOTE_FREQUENCY);
}

function createPianoNote(laneIndex) {
    const lanes = document.querySelectorAll('.piano-lane');
    const lane = lanes[laneIndex];
    
    const note = document.createElement('div');
    note.className = 'piano-note';
    note.dataset.lane = laneIndex;
    note.dataset.id = pianoNoteId;
    note.style.animationDuration = (PIANO_NOTE_SPEED / 1000) + 's';
    
    lane.appendChild(note);
    pianoNotes.push({ 
        element: note, 
        lane: laneIndex, 
        id: pianoNoteId, 
        hit: false,
        createdAt: Date.now()
    });
    
    pianoNoteId++;
    
    // Remover nota após animação
    setTimeout(() => {
        if (!note.classList.contains('hit')) {
            note.remove();
            pianoNotes = pianoNotes.filter(n => n.id !== parseInt(note.dataset.id));
            // Perder combo ao errar
            if (pianoCombo > 0) {
                pianoCombo = 0;
                document.getElementById('piano-combo').textContent = pianoCombo;
            }
        }
    }, PIANO_NOTE_SPEED);
}

function handlePianoKey(e) {
    if (!pianoGameActive) return;
    
    const keyMap = { 'a': 0, 's': 1, 'd': 2, 'f': 3 };
    const laneIndex = keyMap[e.key.toLowerCase()];
    
    if (laneIndex === undefined) return;
    
    handlePianoInput(laneIndex);
}

function handlePianoInput(laneIndex) {
    if (!pianoGameActive) return;
    
    // Feedback visual
    const lanes = document.querySelectorAll('.piano-lane');
    lanes[laneIndex].classList.add('active');
    setTimeout(() => lanes[laneIndex].classList.remove('active'), 150);
    
    // Verificar acerto
    const hitWindow = 100; // pixels de tolerância
    const hitLine = 420; // posição da linha de acerto
    
    let hitNote = null;
    let minDistance = Infinity;
    
    pianoNotes.forEach(note => {
        if (note.lane === laneIndex && !note.hit) {
            const noteRect = note.element.getBoundingClientRect();
            const gameRect = note.element.parentElement.getBoundingClientRect();
            const noteBottom = noteRect.bottom - gameRect.top;
            const distance = Math.abs(noteBottom - hitLine);
            
            if (distance < hitWindow && distance < minDistance) {
                minDistance = distance;
                hitNote = note;
            }
        }
    });
    
    if (hitNote) {
        hitNote.hit = true;
        hitNote.element.classList.add('hit');
        setTimeout(() => hitNote.element.remove(), 300);
        
        pianoHits++;
        pianoCombo++;
        
        // Pontuação com multiplicador de combo
        let points = 100;
        if (pianoCombo >= 50) points = 500;
        else if (pianoCombo >= 30) points = 300;
        else if (pianoCombo >= 10) points = 200;
        
        pianoScore += points * Math.min(pianoCombo, 10);
        
        document.getElementById('piano-score').textContent = pianoScore;
        document.getElementById('piano-combo').textContent = pianoCombo;
        document.getElementById('piano-hits').textContent = pianoHits;
        
        // Feedback baseado na precisão
        let feedback = 'PERFECT! 💜';
        if (minDistance > 60) feedback = 'GOOD! 💕';
        else if (minDistance > 30) feedback = 'GREAT! ✨';
        
        showPianoFeedback(feedback);
    }
}

function showPianoFeedback(text) {
    const feedback = document.createElement('div');
    feedback.className = 'piano-feedback';
    feedback.textContent = text;
    document.getElementById('piano-game').appendChild(feedback);
    
    setTimeout(() => feedback.remove(), 500);
}

function stopPianoGame() {
    if (!pianoGameActive) return;
    
    pianoGameActive = false;
    
    // Parar de gerar notas
    if (pianoNoteInterval) {
        clearInterval(pianoNoteInterval);
        pianoNoteInterval = null;
    }
    
    // Parar música
    if (pianoAudio) {
        pianoAudio.pause();
        pianoAudio = null;
    }
    
    // Calcular resultado
    setTimeout(() => {
        const accuracy = pianoTotal > 0 ? Math.round((pianoHits / pianoTotal) * 100) : 0;
        
        let message = '';
        if (accuracy >= 90) {
            message = `PERFEITO! 💜 ${accuracy}% de acertos! Pontuação: ${pianoScore}`;
            launchConfetti();
        } else if (accuracy >= 70) {
            message = `MUITO BOM! ✨ ${accuracy}% de acertos! Pontuação: ${pianoScore}`;
        } else if (accuracy >= 50) {
            message = `BOM! 💕 ${accuracy}% de acertos! Pontuação: ${pianoScore}`;
        } else {
            message = `Continue tentando! 💜 ${accuracy}% de acertos! Pontuação: ${pianoScore}`;
        }
        
        document.getElementById('piano-result').textContent = message;
    }, 2000);
}

// ===== MODAIS =====
function initModals() {
    // Modal Mensagem Secreta
    const secretBtn = document.getElementById('secret-btn');
    const secretModal = document.getElementById('secret-modal');
    const closeBtn = secretModal.querySelector('.close');
    
    secretBtn.addEventListener('click', () => {
        secretModal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', () => {
        secretModal.style.display = 'none';
    });
    
    // Chuva de Corações - Aguardar o conteúdo estar carregado
    const heartsBtn = document.getElementById('hearts-rain-btn');
    if (heartsBtn) {
        heartsBtn.addEventListener('click', createHeartsRain);
    }
    
    // Fechar modal ao clicar fora
    window.addEventListener('click', (e) => {
        if (e.target === secretModal) {
            secretModal.style.display = 'none';
        }
    });
}

function openImageModal(url, caption) {
    const modal = document.getElementById('image-modal');
    const img = document.getElementById('modal-img');
    const captionText = document.getElementById('modal-caption');
    
    modal.style.display = 'block';
    img.src = url;
    captionText.textContent = caption;
    
    const closeBtn = modal.querySelector('.close-image');
    closeBtn.onclick = () => modal.style.display = 'none';
    
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// ===== CHUVA DE CORAÇÕES =====
function createHeartsRain() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-rain';
            heart.textContent = ['💜', '💖', '💕', '💗'][Math.floor(Math.random() * 4)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }
}

// ===== CONFETES =====
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confetti = [];
    const colors = ['#7b2cbf', '#9d4edd', '#c77dff', '#e0aaff', '#ff6ec7'];
    
    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 10,
            tiltAngleIncremental: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach((c, index) => {
            ctx.beginPath();
            ctx.lineWidth = c.r / 2;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r / 4, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 4);
            ctx.stroke();
            
            c.tiltAngle += c.tiltAngleIncremental;
            c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
            c.x += Math.sin(c.d);
            c.tilt = Math.sin(c.tiltAngle - index / 3) * 15;
            
            if (c.y > canvas.height) {
                confetti.splice(index, 1);
            }
        });
        
        if (confetti.length > 0) {
            requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    draw();
}

// ===== ANIMAÇÕES DE SCROLL =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// ===== CONTROLE DE MÚSICA =====
function initMusicControl() {
    const musicBtn = document.getElementById('music-toggle');
    let isPlaying = false;
    
    // Nota: Para adicionar música real, você precisaria de um arquivo de áudio
    // Este é apenas um controle visual
    musicBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        musicBtn.textContent = isPlaying ? '🎵' : '🎶';
        musicBtn.style.animation = isPlaying ? 'pulse 1s ease infinite' : 'none';
        
        // Aqui você adicionaria o código para tocar/pausar a música
        // const audio = new Audio('caminho-para-musica.mp3');
        // if (isPlaying) audio.play(); else audio.pause();
    });
}

// ===== FUNÇÕES AUXILIARES =====
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ===== EASTER EGGS =====
document.addEventListener('keydown', (e) => {
    // Pressione 'L' para chuva de corações
    if (e.key === 'l' || e.key === 'L') {
        createHeartsRain();
    }
    
    // Pressione 'C' para confetes
    if (e.key === 'c' || e.key === 'C') {
        launchConfetti();
    }
});
