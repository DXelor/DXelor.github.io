function eventos() {
  const menu = document.querySelector('.menu');
  const menuNav = document.querySelector('.nav-menu');
  if (!menu || !menuNav) return;

  const menuIcon = menu.getAttribute('src');
  menu.setAttribute('role', 'button');
  menu.setAttribute('tabindex', '0');
  menu.setAttribute('aria-controls', 'navigation-menu');
  menuNav.id = 'navigation-menu';
  menuNav.setAttribute('aria-label', 'Navegación principal');

  const setOpen = (open) => {
    menuNav.classList.toggle('spread', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.src = open ? './img/x.svg' : menuIcon;
  };

  setOpen(false);
  menu.addEventListener('click', () => {
    setOpen(menu.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      menu.click();
    }
  });
  menuNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !menuNav.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuNav.classList.contains('spread')) {
      setOpen(false);
      menu.focus();
    }
  });
}

export { eventos };
