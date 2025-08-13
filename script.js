document.addEventListener('DOMContentLoaded', () => {

    // ===================================
    // === LÓGICA DO MODO ESCURO (Existente) ===
    // ===================================
    const themeToggleInput = document.getElementById('theme-toggle-input');
    const body = document.body;

    function setTema(tema) {
        if (tema === 'dark') {
            body.classList.add('dark-mode');
            themeToggleInput.checked = true;
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            themeToggleInput.checked = false;
            localStorage.setItem('theme', 'light');
        }
    }

    themeToggleInput.addEventListener('change', () => {
        if (themeToggleInput.checked) {
            setTema('dark');
        } else {
            setTema('light');
        }
    });

    const preferenciaSalva = localStorage.getItem('theme');
    if (preferenciaSalva) {
        setTema(preferenciaSalva);
    } else {
        const preferenciaSistema = window.matchMedia('(prefers-color-scheme: dark)');
        if (preferenciaSistema.matches) {
            setTema('dark');
        } else {
            setTema('light');
        }
    }

    // ==================================================
    // === CÓDIGO PARA ANIMAÇÃO AO ROLAR (SCROLL) ===
    // ==================================================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Ativa quando 10% do elemento estiver visível
    });

    const elementsToReveal = document.querySelectorAll('.reveal-on-scroll');
    elementsToReveal.forEach(element => {
        observer.observe(element);
    });

});