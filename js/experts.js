(() => {
    const list = document.getElementById('knowledge-list');
    const toggle = document.querySelector('.experts-toggle');

    if (!list || !toggle) return;

    const items = [...list.querySelectorAll('.cont-expert')];
    const smallScreen = window.matchMedia('(max-width: 800px)');
    let expanded = false;

    const render = () => {
        const visibleCount = smallScreen.matches ? 2 : 3;

        items.forEach((item, index) => {
            item.hidden = !expanded && index >= visibleCount;
        });
        toggle.hidden = items.length <= visibleCount;
        toggle.setAttribute('aria-expanded', String(expanded));
        toggle.textContent = expanded ? 'ver menos' : 'ver mas';
    };

    toggle.addEventListener('click', () => {
        expanded = !expanded;
        render();
    });
    smallScreen.addEventListener('change', render);
    render();
})();
