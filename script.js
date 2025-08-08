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