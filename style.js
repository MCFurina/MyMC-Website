document.addEventListener('pointerdown', (event) => {
    const button = event.target.closest('.ripple-btn');

    if (!button) return;

    const rect = button.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const radius = Math.hypot(
        Math.max(x, rect.width - x),
        Math.max(y, rect.height - y)
    );

    const ripple = document.createElement('span');

    ripple.className = 'ripple';
    ripple.style.width = `${radius * 2}px`;
    ripple.style.height = `${radius * 2}px`;
    ripple.style.left = `${x - radius}px`;
    ripple.style.top = `${y - radius}px`;

    button.appendChild(ripple);

    ripple.addEventListener('animationend', () => {
        ripple.remove();
    }, { once: true });
});
