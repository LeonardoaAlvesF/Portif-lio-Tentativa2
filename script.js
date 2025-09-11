/* ----------------------------------------- Carroussel ------------------------------------------ */

const track = document.querySelector('.carousel-track');
let index = 0;
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');

// Atualiza o estado dos botões
function updateButtons() {
    prevButton.disabled = index === 0;
    nextButton.disabled = index === 1;
}

// Movimento automático
setInterval(() => {
    index = (index + 1) % 2; // Alterna entre 0 e 1
    track.style.transform = `translateX(-${index * 50}%)`;
    updateButtons(); // Atualiza os botões quando o carrossel muda automaticamente
}, 6000);

// Move o carrossel para a esquerda
prevButton.addEventListener('click', () => {
    if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * 50}%)`;
        updateButtons();
    }
});

// Move o carrossel para a direita
nextButton.addEventListener('click', () => {
    if (index < 1) {
        index++;
        track.style.transform = `translateX(-${index * 50}%)`;
        updateButtons();
    }
});

// Inicializa os botões
updateButtons();

/* ----------------------------------------- Transition AboutMe Text ------------------------------------------ */

// Seleciona os elementos do "About Me"
const aboutSection = document.querySelector('#aboutMe');
const aboutText = document.querySelector('#about');
const educationText = document.querySelector('#education');

// Função para verificar se o elemento está visível na viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom > 0
    );
}

// Adiciona a classe "active" quando o usuário rolar até a seção
function handleScroll() {
    if (isElementInViewport(aboutSection)) {
        aboutText.classList.add('active');
        educationText.classList.add('active');
    }
}

// Escuta o evento de scroll
window.addEventListener('scroll', handleScroll);