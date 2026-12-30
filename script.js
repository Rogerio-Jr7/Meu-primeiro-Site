const botaoTema = document.getElementById('toggle-theme');
const corpoPagina = document.body;

// 1. Ao carregar a página, verifica se o usuário escolheu o modo claro anteriormente
const temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'claro') {
  corpoPagina.classList.add('light');
  botaoTema.textContent = '🌙 Modo Escuro';
}

// 2. Ao clicar no botão, alterna o tema e salva a escolha
botaoTema.addEventListener('click', () => {
  corpoPagina.classList.toggle('light');

  if (corpoPagina.classList.contains('light')) {
    localStorage.setItem('tema', 'claro');
    botaoTema.textContent = '🌙 Modo Escuro';
  } else {
    localStorage.setItem('tema', 'escuro');
    botaoTema.textContent = '☀️ Modo Claro';
  }
});
