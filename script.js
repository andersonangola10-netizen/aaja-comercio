// ==================== SMOOTH SCROLLING ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== FAQ ACCORDION ==================== 
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all other items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ==================== CONTACT FORM ==================== 
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelectorAll('input[type="text"]')[1]?.value || '';
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }
        
        // WhatsApp message
        const whatsappMessage = `Olá AAJÁ! Meu nome é ${name}. ${message} Podem contactar-me em ${email} ou ${phone}.`;
        const whatsappURL = `https://wa.me/244923456789?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappURL, '_blank');
        
        // Reset form
        contactForm.reset();
        alert('Mensagem enviada! Você será redirecionado para WhatsApp.');
    });
}

// ==================== CTA BUTTONS ==================== 
document.querySelectorAll('.cta-nav, .btn-primary').forEach(button => {
    button.addEventListener('click', function() {
        const whatsappURL = 'https://wa.me/244923456789?text=Olá%20AAJÁ!%20Gostaria%20de%20receber%20um%20orçamento%20gratuito.';
        window.open(whatsappURL, '_blank');
    });
});

// ==================== WHATSAPP BUTTONS ==================== 
document.querySelectorAll('.btn-whatsapp').forEach(button => {
    button.addEventListener('click', function() {
        const service = this.closest('.service-card')?.querySelector('h3')?.textContent || 
                       this.closest('.pricing-card')?.querySelector('h3')?.textContent || 
                       'Informações sobre serviços';
        
        const whatsappMessage = `Olá AAJÁ! Gostaria de saber mais sobre ${service}.`;
        const whatsappURL = `https://wa.me/244923456789?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappURL, '_blank');
    });
});

// ==================== SCROLL ANIMATIONS ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-in-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with animation potential
document.querySelectorAll('.service-card, .stat, .feature-card, .pricing-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== COUNTER ANIMATION ==================== 
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('h3');
            if (statNumber && statNumber.textContent.includes('+')) {
                const number = parseInt(statNumber.textContent);
                animateCounter(statNumber, number);
                statsObserver.unobserve(entry.target);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.stat').forEach(stat => {
    statsObserver.observe(stat);
});

// ==================== NAVBAR SHADOW ON SCROLL ==================== 
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});

// ==================== MOBILE MENU (Future Enhancement) ==================== 
// Placeholder for future mobile menu functionality
function setupMobileMenu() {
    // This can be enhanced in the future to add a hamburger menu
    const navLinks = document.querySelector('.nav-links');
    if (window.innerWidth <= 768 && navLinks) {
        navLinks.style.display = 'none';
    }
}

window.addEventListener('load', setupMobileMenu);
window.addEventListener('resize', setupMobileMenu);

// ==================== FORM VALIDATION ==================== 
const inputs = document.querySelectorAll('input, textarea, select');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.type === 'email') {
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
            this.style.borderColor = isValid || !this.value ? 'var(--border-color)' : '#ff6b6b';
        }
    });
});

// ==================== DYNAMIC YEAR IN FOOTER ==================== 
const year = new Date().getFullYear();
document.querySelectorAll('.footer-bottom').forEach(footer => {
    const text = footer.innerHTML;
    footer.innerHTML = text.replace(/2026/g, year);
});