// Subtle parallax and hover effects
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    const bg = document.querySelector('.bg-vibe');
    bg.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
});

// Smooth reveal animation for elements
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('h1, p, .cta-group, .badge').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
    observer.observe(el);
});

// Log for the Vibe
console.log("%c Made with Antigravity 🚀 ", "background: #8b5cf6; color: #fff; padding: 5px; border-radius: 5px; font-weight: bold;");
