/* Constelación Cyberpunk en Canvas 2D, sin dependencias externas. */
(() => {
    'use strict';

    const canvas = document.getElementById('hero-particles');
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const mobile = window.matchMedia('(max-width: 768px)');
    const colors = ['#00F0FF', '#FCEE0A', '#FF0055'];
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false, alpha: 0 };
    let width = 0, height = 0, particles = [];
    let frame = 0, resizeFrame = 0, lastTime = 0;

    // La constelación se anima incluso con reducir movimiento activado.
    // Un único canvas cubre la ventana en todas las secciones de la página.
    function canAnimate() {
        return !document.hidden && width > 0 && height > 0;
    }

    function syncAnimation() {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
        if (document.hidden) pointer.active = false;
        if (canAnimate()) frame = requestAnimationFrame(animate);
    }

    function resize() {
        // El tamaño depende de la ventana, no de la altura total del documento.
        // Así, abrir "ver más" no aumenta el consumo de memoria del canvas.
        width = document.documentElement.clientWidth;
        height = window.innerHeight;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        // Nitidez en pantallas Retina; límite de 2 para controlar memoria y batería.
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        // Exactamente la mitad de partículas en ventanas de 768 px o menos.
        particles = Array.from({ length: mobile.matches ? 40 : 80 }, () => {
            const accent = Math.random();
            return {
                x: Math.random() * width, y: Math.random() * height,
                vx: (Math.random() - 0.5) * 20, vy: (Math.random() - 0.5) * 20,
                radius: 1 + Math.random() * 1.5,
                color: colors[accent < 0.8 ? 0 : accent < 0.9 ? 1 : 2]
            };
        });
        pointer.active = false;
        pointer.alpha = 0;
        syncAnimation();
    }

    // Agrupamos los eventos resize en un único ajuste por fotograma.
    function requestResize() {
        if (resizeFrame) return;
        resizeFrame = requestAnimationFrame(() => {
            resizeFrame = 0;
            resize();
        });
    }

    function line(x1, y1, x2, y2, opacity) {
        ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    function animate(time) {
        frame = 0;
        if (!canAnimate()) return;
        frame = requestAnimationFrame(animate);

        // Máximo 30 FPS; velocidad independiente de la frecuencia de la pantalla.
        if (lastTime && time - lastTime < 1000 / 30) return;
        const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 30;
        lastTime = time;
        ctx.clearRect(0, 0, width, height);

        // Interpolación para que la interacción y su desaparición sean suaves.
        const easing = Math.min(1, delta * 8);
        pointer.x += (pointer.targetX - pointer.x) * easing;
        pointer.y += (pointer.targetY - pointer.y) * easing;
        pointer.alpha += ((pointer.active ? 1 : 0) - pointer.alpha) * easing;

        for (const p of particles) {
            p.x += p.vx * delta;
            p.y += p.vy * delta;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
            p.x = Math.max(0, Math.min(width, p.x));
            p.y = Math.max(0, Math.min(height, p.y));
        }

        // Cada pareja se evalúa una sola vez; las líneas se atenúan con la distancia.
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const distance = Math.hypot(p.x - q.x, p.y - q.y);
                if (distance < 150) line(p.x, p.y, q.x, q.y, (1 - distance / 150) * 0.24);
            }
            if (pointer.alpha > 0.01) {
                const distance = Math.hypot(p.x - pointer.x, p.y - pointer.y);
                if (distance < 180) line(p.x, p.y, pointer.x, pointer.y, (1 - distance / 180) * 0.5 * pointer.alpha);
            }
        }

        // Los puntos se pintan encima de las líneas; el fondo permanece transparente.
        for (const p of particles) {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    window.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse' || !canAnimate()) return;
        pointer.targetX = event.clientX;
        pointer.targetY = event.clientY;
        if (!pointer.active) {
            pointer.x = pointer.targetX;
            pointer.y = pointer.targetY;
        }
        pointer.active = true;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { pointer.active = false; });
    window.addEventListener('blur', () => { pointer.active = false; });
    window.addEventListener('resize', requestResize, { passive: true });
    document.addEventListener('visibilitychange', syncAnimation);
    mobile.addEventListener('change', requestResize);

    resize();
})();
