const botaoTema = document.getElementById('toggle-theme');
const corpoPagina = document.body;

botaoTema.addEventListener('click', () => {
  corpoPagina.classList.toggle('light');

  if (corpoPagina.classList.contains('light')) {
    botaoTema.textContent = '🌙 Modo Escuro';
  } else {
    botaoTema.textContent = '☀️ Modo Claro';
  }
});
