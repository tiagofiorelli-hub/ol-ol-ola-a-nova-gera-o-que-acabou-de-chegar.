// ====================== CONTROLES DE ACESSIBILIDADE ======================
// Font size
let fontSize = 16;

const decreaseBtn = document.getElementById('decreaseFont');
const resetBtn = document.getElementById('resetFont');
const increaseBtn = document.getElementById('increaseFont');

const highContrastBtn = document.getElementById('highContrast');
const darkModeBtn = document.getElementById('darkMode');

const speakBtn = document.getElementById('speakBtn');
const skipLink = document.getElementById('skipLink');

// Função para ajustar tamanho da fonte
function setFontSize(size) {
    fontSize = size;
    document.body.style.fontSize = `${size}px`;
}

decreaseBtn.addEventListener('click', () => {
    if (fontSize > 14) setFontSize(fontSize - 1);
});

increaseBtn.addEventListener('click', () => {
    if (fontSize < 24) setFontSize(fontSize + 1);
});

resetBtn.addEventListener('click', () => {
    setFontSize(16);
});

// High contrast
highContrastBtn.addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
    highContrastBtn.style.background = document.body.classList.contains('high-contrast') ? '#d32f2f' : '#f1f3f5';
});

// Dark mode
darkModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    darkModeBtn.style.background = document.body.classList.contains('dark-mode') ? '#4a90e2' : '#f1f3f5';
});

// Speak text (Web Speech API)
speakBtn.addEventListener('click', () => {
    const text = document.body.innerText;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    speechSynthesis.speak(utterance);
});

// Pular para o conteúdo
skipLink.addEventListener('click', () => {
    document.querySelector('main').scrollIntoView({ behavior: 'smooth' });
});

// Salvar preferências no localStorage
function savePreferences() {
    localStorage.setItem('fontSize', fontSize);
    localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

function loadPreferences() {
    const savedSize = localStorage.getItem('fontSize');
    if (savedSize) setFontSize(parseInt(savedSize));

    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
        highContrastBtn.style.background = '#d32f2f';
    }
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        darkModeBtn.style.background = '#4a90e2';
    }
}

window.addEventListener('load', loadPreferences);
window.addEventListener('beforeunload', savePreferences);