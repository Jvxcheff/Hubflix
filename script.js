// Script para alternar entre modo escuro e claro

// Seleciona o botão de toggle
const themeToggle = document.getElementById('theme-toggle');

// Função para aplicar o tema salvo no localStorage
function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.textContent = '☀️'; // Ícone para light mode
    } else {
        document.body.classList.remove('light-mode');
        themeToggle.textContent = '🌙'; // Ícone para dark mode
    }
}

// Aplica o tema salvo ao carregar a página
applySavedTheme();

// Adiciona evento de clique ao botão
themeToggle.addEventListener('click', () => {
    // Alterna a classe 'light-mode' no body
    document.body.classList.toggle('light-mode');

    // Verifica se o modo claro está ativo
    const isLightMode = document.body.classList.contains('light-mode');

    // Salva a preferência no localStorage
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');

    // Atualiza o ícone do botão
    themeToggle.textContent = isLightMode ? '☀️' : '🌙';
});

// Funcionalidade dos perfis
// Seleciona todos os perfis
const profiles = document.querySelectorAll('.profile');

// Adiciona evento de clique a cada perfil
profiles.forEach(profile => {
    profile.addEventListener('click', (e) => {
        // Obtém o nome do perfil a partir do figcaption
        const profileName = profile.querySelector('figcaption').textContent;

        // Obtém a imagem do perfil a partir do src da img
        const profileImage = profile.querySelector('img').src;

        // Armazena o nome e a imagem no localStorage
        localStorage.setItem('perfilAtivoNome', profileName);
        localStorage.setItem('perfilAtivoImagem', profileImage);

        // Redireciona para a página do catálogo
        window.location.href = profile.getAttribute('href');
    });
});