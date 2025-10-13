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





/* ----------------------------------------- Transition Contact Section ------------------------------------------ */

// Seleciona o elemento de texto (título, parágrafo)
const contactText = document.querySelector('#contact-text'); 
// Seleciona o contêiner dos cartões (será usado para checar a visibilidade)
const contactGrid = document.querySelector('#contact-grid'); 
// Seleciona *TODOS* os cartões com a nova classe 'contact-item-reveal'
const contactCards = document.querySelectorAll('.contact-item-reveal'); 

// NOTA: A função isElementInViewport(el) já existe no seu script.js. 
// A função abaixo a utiliza para checar se a área de Contato entrou na tela.

function handleContactScroll() {
    // Usamos o container do grid para saber quando a seção está visível
    if (isElementInViewport(contactGrid)) {
        
        // 1. Revela o texto imediatamente
        contactText.classList.add('active'); 

        // 2. Revela os cartões sequencialmente (staggered)
        contactCards.forEach((card, index) => {
            // Adiciona um delay de 100ms para cada cartão (ex: 0ms, 100ms, 200ms...)
            // O +300ms garante que os cartões comecem a aparecer após o texto já ter surgido.
            setTimeout(() => {
                card.classList.add('active');
            }, 100 * index + 300); 
        });

        // Remove o listener para que a animação só ocorra uma vez e pare de consumir recursos
        window.removeEventListener('scroll', handleContactScroll);
    }
}

// Escuta o evento de scroll
window.addEventListener('scroll', handleContactScroll); 

// Adiciona a classe 'active' se a seção já estiver visível no carregamento da página
handleContactScroll();