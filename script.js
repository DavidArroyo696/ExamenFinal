// script.js - controla la animación, velocidad y fullscreen
document.addEventListener('DOMContentLoaded', () => {
    const santa = document.getElementById('santa');
    const message = document.getElementById('message');
    const toggleBtn = document.getElementById('toggleDance');
    const fsBtn = document.getElementById('fullscreenBtn');
    const speedRange = document.getElementById('speedRange');
    let dancing = true;

    // Establece la velocidad inicial
    function setSpeed(value) {
        // value: 0.5 - 2.0 ; we'll map to animation-duration multiplier
        const hipDuration = (1.0 / value).toFixed(2) + 's'; // faster => smaller duration
        const buttDuration = (0.9 / value).toFixed(2) + 's';
        santa.style.animationDuration = hipDuration;
        // apply pants animation duration
        const pants = santa.querySelectorAll('.pants');
        pants.forEach(p => p.style.animationDuration = buttDuration);
        // message pop adjust
        message.style.setProperty('--msg-speed', (1.2 / value) + 's');
    }

    // Start dancing on load
    setSpeed(Number(speedRange.value));
    message.classList.add('happy');

    // Toggle dancing/paused
    toggleBtn.addEventListener('click', () => {
        dancing = !dancing;
        if (dancing) {
            santa.classList.add('dancing');
            message.classList.add('happy');
            toggleBtn.textContent = 'Pausar / Reanudar';
        } else {
            santa.classList.remove('dancing');
            message.classList.remove('happy');
            toggleBtn.textContent = 'Reanudar / Pausar';
        }
    });

    // Fullscreen
    fsBtn.addEventListener('click', async() => {
        try {
            if (!document.fullscreenElement) {
                await document.documentElement.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch (err) {
            console.warn('Fullscreen error:', err);
        }
    });

    // Speed control
    speedRange.addEventListener('input', (e) => {
        setSpeed(Number(e.target.value));
    });

    // Ensure initial state: santa dancing
    santa.classList.add('dancing');

    // Small extra: make the JOJOJO text pulse when click
    const jojo = document.querySelector('.jojo');
    jojo.addEventListener('click', () => {
        jojo.animate([
            { transform: 'scale(1) rotate(0deg)' },
            { transform: 'scale(1.25) rotate(-8deg)' },
            { transform: 'scale(1) rotate(6deg)' },
            { transform: 'scale(1) rotate(0deg)' }
        ], { duration: 700, easing: 'ease-out' });
    });

    // Accessibility: If user prefers reduced motion, stop animations
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
        santa.classList.remove('dancing');
        message.classList.remove('happy');
    }
});