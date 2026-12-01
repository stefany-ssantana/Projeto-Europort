let slideAtual = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function mostrarSlide(indice) {
    // Faz o carrossel dar a volta ao chegar no início ou no fim
    if (indice >= slides.length) {
        slideAtual = 0;
    } else if (indice < 0) {
        slideAtual = slides.length - 1;
    } else {
        slideAtual = indice;
    }

    // Remove a classe 'ativo' de todos os slides e bolinhas
    slides.forEach(slide => slide.classList.remove('ativo'));
    dots.forEach(dot => dot.classList.remove('ativo'));

    // Ativa apenas o slide e a bolinha atuais
    slides[slideAtual].classList.add('ativo');
    dots[slideAtual].classList.add('ativo');
}

function mudarSlide(direcao) {
    mostrarSlide(slideAtual + direcao);
}

function irParaSlide(indice) {
    mostrarSlide(indice);
}

// Opcional: Passar os slides automaticamente a cada 5 segundos
setInterval(() => {
    mudarSlide(1);
}, 5000);