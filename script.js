document.addEventListener('DOMContentLoaded', () => {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const nextPageBtn = document.getElementById('nextPageBtn');
    const backgroundMusic = document.getElementById('backgroundMusic');
    const heartContainer = document.querySelector('.heart-container');
    const loveYouGrid = document.querySelector('.love-you-grid');

    // Navegação para a segunda página
    nextPageBtn.addEventListener('click', () => {
        page1.classList.remove('active');
        page2.classList.add('active');
        playMusicAndHearts();
    });

    // Função para tocar a música e iniciar a animação dos corações/texto
    function playMusicAndHearts() {
        // Tenta tocar a música. Em alguns navegadores, o autoplay é bloqueado
        // se não houver interação prévia do usuário.
        backgroundMusic.play().catch(e => {
            console.log("Autoplay da música bloqueado. O usuário precisa interagir.", e);
            // Você pode adicionar um ícone de play aqui se quiser
        });

        createFloatingHearts();
        createLoveYouMessages();
    }

    // Função para criar corações flutuantes
    function createFloatingHearts() {
        const numberOfHearts = 50; // Quantidade de corações
        for (let i = 0; i < numberOfHearts; i++) {
            const heart = document.createElement('span');
            heart.classList.add('heart');
            heart.innerHTML = '&#10084;'; // Caractere de coração ♥

            // Posição aleatória na tela
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.top = `${Math.random() * 100}vh`;

            // Tamanho aleatório
            const size = Math.random() * 2 + 1; // Entre 1em e 3em
            heart.style.fontSize = `${size}em`;

            // Atraso de animação para que apareçam em momentos diferentes
            heart.style.animationDelay = `${Math.random() * 10}s`;
            heart.style.animationDuration = `${Math.random() * 8 + 7}s`; // Duração da animação entre 7 e 15 segundos

            heartContainer.appendChild(heart);
        }
    }

    // Função para criar os mil "I love you"
    function createLoveYouMessages() {
        const totalMessages = 1000;
        for (let i = 0; i < totalMessages; i++) {
            const span = document.createElement('span');
            span.classList.add('love-you-item');
            span.textContent = 'I love you';
            loveYouGrid.appendChild(span);
        }
    }

    // Ativa a primeira página ao carregar
    page1.classList.add('active');
});