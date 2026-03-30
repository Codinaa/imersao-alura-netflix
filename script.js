const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const storageKey = 'netflix-theme';

if (!themeToggle) {
  throw new Error('Botão de alternância de tema não encontrado.');
}

const applyTheme = (theme) => {
  const isLightTheme = theme === 'light';
  body.classList.toggle('light-theme', isLightTheme);
  themeToggle.setAttribute('aria-pressed', String(isLightTheme));
  themeToggle.setAttribute('aria-label', isLightTheme ? 'Ativar modo escuro' : 'Ativar modo claro');
};

const savedTheme = localStorage.getItem(storageKey);
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
const initialTheme = savedTheme || (prefersLight ? 'light' : 'dark');
applyTheme(initialTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = body.classList.contains('light-theme') ? 'dark' : 'light';
  applyTheme(nextTheme);
  localStorage.setItem(storageKey, nextTheme);
});
