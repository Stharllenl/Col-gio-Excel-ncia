// Variáveis globais
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar carrossel
    initCarousel();
    
    // Configurar menu mobile
    setupMobileMenu();
    
    // Configurar scroll suave para links de navegação
    setupSmoothScroll();
    
    // Configurar animações ao scroll
    setupScrollAnimations();
    
    // Configurar formulário de contato
    setupContactForm();
    
    // Configurar header transparente
    setupHeaderScroll();
});

// Função do carrossel
function initCarousel() {
    // Auto-play do carrossel
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function changeSlide(direction) {
    // Remover classe active do slide atual
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Calcular novo índice
    currentSlideIndex += direction;
    
    // Verificar limites
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Adicionar classe active ao novo slide
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
}

function currentSlide(index) {
    // Remover classe active do slide atual
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Definir novo índice
    currentSlideIndex = index - 1;
    
    // Adicionar classe active ao novo slide
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
}

// Menu mobile
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Scroll suave para links de navegação
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animações ao scroll
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
}

// Header com efeito de scroll
function setupHeaderScroll() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
}

// Formulário de contato
function setupContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envio do formulário
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            // Simular delay de envio
            setTimeout(() => {
                submitBtn.textContent = 'Mensagem Enviada!';
                submitBtn.style.background = '#10b981';
                
                // Reset após 3 segundos
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    form.reset();
                }, 3000);
            }, 2000);
        });
    }
}

// Função para botões CTA
function handleCTAClick(action) {
    switch(action) {
        case 'matricular':
            // Scroll para seção de contato
            document.querySelector('#contato').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            break;
        case 'agendar-visita':
            // Abrir modal ou scroll para contato
            document.querySelector('#contato').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            break;
        case 'conhecer-mais':
            // Scroll para seção sobre
            document.querySelector('#sobre').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            break;
    }
}

// Event listeners para botões CTA
document.addEventListener('DOMContentLoaded', function() {
    // Botões de matrícula
    document.querySelectorAll('.pricing-btn').forEach(btn => {
        btn.addEventListener('click', () => handleCTAClick('matricular'));
    });
    
    // Botão principal do hero
    document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.textContent.includes('Agendar')) {
            btn.addEventListener('click', () => handleCTAClick('agendar-visita'));
        }
    });
    
    // Botão secundário do hero
    document.querySelectorAll('.btn-secondary').forEach(btn => {
        if (btn.textContent.includes('Conhecer')) {
            btn.addEventListener('click', () => handleCTAClick('conhecer-mais'));
        }
    });
    
    // Botão CTA do header
    document.querySelector('.cta-button').addEventListener('click', () => {
        handleCTAClick('matricular');
    });
});

// Função para adicionar efeitos de hover nos cards
function addHoverEffects() {
    const cards = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Inicializar efeitos de hover
document.addEventListener('DOMContentLoaded', addHoverEffects);

// Função para lazy loading de imagens
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Função para contador animado (se necessário)
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Função para validação de formulário em tempo real
function setupFormValidation() {
    const inputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remover classes de erro anteriores
    field.classList.remove('error', 'success');
    
    // Validação baseada no tipo de campo
    switch(field.type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
            break;
        case 'tel':
            const phoneRegex = /^[\d\s\-\(\)]+$/;
            isValid = phoneRegex.test(value) && value.length >= 10;
            break;
        default:
            isValid = value.length > 0;
    }
    
    // Aplicar classes de estilo
    if (isValid) {
        field.classList.add('success');
    } else {
        field.classList.add('error');
    }
    
    return isValid;
}

// CSS adicional para validação (será adicionado dinamicamente)
const validationStyles = `
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: #ef4444;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }
    
    .form-group input.success,
    .form-group select.success,
    .form-group textarea.success {
        border-color: #10b981;
        box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
    }
`;

// Adicionar estilos de validação
const styleSheet = document.createElement('style');
styleSheet.textContent = validationStyles;
document.head.appendChild(styleSheet);

// Inicializar validação de formulário
document.addEventListener('DOMContentLoaded', setupFormValidation);

