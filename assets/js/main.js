// Idioma (ES/EN) y año del pie. El idioma se recuerda en el navegador;
// la primera vez se toma del navegador del visitante.
(() => {
    const root = document.documentElement;
    const KEY = 'portfolio-lang';

    const titles = {
        es: 'Jaime Mahe — Ingeniero en Software',
        en: 'Jaime Mahe — Software Engineer',
    };

    function saved() {
        try { return localStorage.getItem(KEY); } catch { return null; }
    }

    function apply(lang) {
        root.dataset.lang = lang;
        root.lang = lang;
        document.title = titles[lang];
        const btn = document.getElementById('lang-toggle');
        if (btn) btn.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
    }

    const initial = saved() ?? ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
    apply(initial === 'en' ? 'en' : 'es');

    document.addEventListener('DOMContentLoaded', () => {
        apply(root.dataset.lang);
        document.getElementById('lang-toggle')?.addEventListener('click', () => {
            const next = root.dataset.lang === 'es' ? 'en' : 'es';
            apply(next);
            try { localStorage.setItem(KEY, next); } catch { /* sin almacenamiento: no pasa nada */ }
        });
        const year = document.getElementById('year');
        if (year) year.textContent = String(new Date().getFullYear());
    });
})();
