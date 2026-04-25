document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll para links Internos
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('href');
            if (id === "#") return;
            const target = document.querySelector(id);
            if(target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // 2. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active')); // Fecha os demais
            if (!isActive) item.classList.add('active'); // Abre o atual
        });
    });

    // 3. Fade-up Animations Trigger on Scroll
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    // 4. Temporizador de Escassez no Footer
    const timerElement = document.getElementById('countdown');
    if(timerElement) {
        // Ex: 1 hora, 12 min, 55 segundos de urgência restrita
        let timeInSeconds = (1 * 60 * 60) + (12 * 60) + 55;

        const updateTimer = () => {
            const hours = Math.floor(timeInSeconds / 3600);
            const minutes = Math.floor((timeInSeconds % 3600) / 60);
            const seconds = timeInSeconds % 60;

            const fHours = hours < 10 ? "0" + hours : hours;
            const fMinutes = minutes < 10 ? "0" + minutes : minutes;
            const fSeconds = seconds < 10 ? "0" + seconds : seconds;

            timerElement.textContent = `${fHours}:${fMinutes}:${fSeconds}`;

            if (timeInSeconds > 0) timeInSeconds--;
        };

        setInterval(updateTimer, 1000);
        updateTimer();
    }
});
