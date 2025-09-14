// World Cup 2030 Morocco Tickets - Futuristic JavaScript

// Sample matches data
const matches = [
    {
        id: 1,
        date: "June 15, 2024",
        time: "18:00",
        stadium: "Casablanca Stadium",
        homeTeam: "Morocco",
        awayTeam: "Brazil",
        homeFlag: "🇲🇦",
        awayFlag: "🇧🇷",
        price: "$150"
    },
    {
        id: 2,
        date: "June 16, 2024",
        time: "15:00",
        stadium: "Rabat Stadium",
        homeTeam: "France",
        awayTeam: "Germany",
        homeFlag: "🇫🇷",
        awayFlag: "🇩🇪",
        price: "$140"
    },
    {
        id: 3,
        date: "June 17, 2024",
        time: "20:00",
        stadium: "Marrakesh Arena",
        homeTeam: "Spain",
        awayTeam: "Argentina",
        homeFlag: "🇪🇸",
        awayFlag: "🇦🇷",
        price: "$145"
    },
    {
        id: 4,
        date: "June 18, 2024",
        time: "17:00",
        stadium: "Fez Stadium",
        homeTeam: "England",
        awayTeam: "Italy",
        homeFlag: "🇬🇧",
        awayFlag: "🇮🇹",
        price: "$130"
    },
    {
        id: 5,
        date: "June 19, 2024",
        time: "19:00",
        stadium: "Tangier Stadium",
        homeTeam: "Portugal",
        awayTeam: "Netherlands",
        homeFlag: "🇵🇹",
        awayFlag: "🇳🇱",
        price: "$135"
    },
    {
        id: 6,
        date: "June 20, 2024",
        time: "16:00",
        stadium: "Agadir Stadium",
        homeTeam: "Belgium",
        awayTeam: "Croatia",
        homeFlag: "🇧🇪",
        awayFlag: "🇭🇷",
        price: "$125"
    }
];

// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const matchesGrid = document.getElementById('matchesGrid');
const ticketForm = document.getElementById('ticketForm');
const matchSelect = document.getElementById('match');
const modalOverlay = document.getElementById('modalOverlay');
const modalMessage = document.getElementById('modalMessage');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeLoading();
    initializeParticles();
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    loadMatches();
    populateMatchSelect();
    initializeForm();
    initializeHoverEffects();
    initializeParallax();
});

// Loading Screen
function initializeLoading() {
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 3000);
}

// Particle System
function initializeParticles() {
    const particleContainer = document.getElementById('particleContainer');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particleContainer);
    }

    // Add new particles periodically
    setInterval(() => {
        createParticle(particleContainer);
    }, 2000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position and properties
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    
    // Random colors
    const colors = ['#00ff88', '#ff0040', '#ffffff'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 15000);
}

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active link highlighting
    window.addEventListener('scroll', updateActiveLink);
}

// Update active navigation link based on scroll position
function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Scroll effects
function initializeScrollEffects() {
    // Navbar background change on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 255, 136, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.match-card, .contact-card, .feature-card, .ticket-form-container').forEach(el => {
        observer.observe(el);
    });
}

// Initialize animations
function initializeAnimations() {
    // Animate hero elements on load
    const heroElements = document.querySelectorAll('.hero-badge, .hero-title .title-word, .hero-subtitle, .hero-stats, .hero-actions');
    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
    });

    // Counter animation for stats
    animateCounters();
}

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    });
}

// Parallax scrolling
function initializeParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.shape');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    });
}

// Load and display matches
function loadMatches() {
    matchesGrid.innerHTML = '';
    
    matches.forEach((match, index) => {
        const matchCard = createMatchCard(match);
        matchCard.style.animationDelay = `${index * 0.1}s`;
        matchesGrid.appendChild(matchCard);
    });
}

// Create match card element
function createMatchCard(match) {
    const card = document.createElement('div');
    card.className = 'match-card';
    
    card.innerHTML = `
        <div class="match-date">
            <i class="fas fa-calendar"></i>
            ${match.date} at ${match.time}
        </div>
        <div class="match-teams">
            <div class="team">
                <div class="team-flag">${match.homeFlag}</div>
                <div class="team-name">${match.homeTeam}</div>
            </div>
            <div class="vs">VS</div>
            <div class="team">
                <div class="team-flag">${match.awayFlag}</div>
                <div class="team-name">${match.awayTeam}</div>
            </div>
        </div>
        <div class="match-stadium">
            <i class="fas fa-map-marker-alt"></i>
            ${match.stadium}
        </div>
        <div class="match-price">
            <span class="price-label">Starting from</span>
            <span class="price-value">${match.price}</span>
        </div>
        <button class="buy-ticket-btn" onclick="scrollToTickets('${match.homeTeam} vs ${match.awayTeam}')">
            <i class="fas fa-ticket-alt"></i>
            Buy Ticket
        </button>
    `;
    
    return card;
}

// Populate match select dropdown
function populateMatchSelect() {
    matchSelect.innerHTML = '<option value=""></option>';
    
    matches.forEach(match => {
        const option = document.createElement('option');
        option.value = match.id;
        option.textContent = `${match.homeTeam} vs ${match.awayTeam} - ${match.date}`;
        matchSelect.appendChild(option);
    });
}

// Initialize form functionality
function initializeForm() {
    ticketForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(ticketForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const tickets = formData.get('tickets');
        const match = formData.get('match');
        const message = formData.get('message');
        
        // Validate form
        if (!name || !email || !tickets || !match) {
            showAlert('Please fill in all required fields', 'error');
            return;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = ticketForm.querySelector('.btn-submit');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            const selectedMatch = matches.find(m => m.id == match);
            const ticketCount = tickets.split(' ')[0];
            
            const message = `
                🎉 Thank you ${name}! 
                
                Your booking has been confirmed:
                • ${ticketCount} ticket(s) to ${selectedMatch.homeTeam} vs ${selectedMatch.awayTeam}
                • Match: ${selectedMatch.date} at ${selectedMatch.stadium}
                • Confirmation email sent to ${email}
                
                We'll contact you soon with payment details!
            `;
            
            showModal(message);
            ticketForm.reset();
            
            // Reset button
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Show modal
function showModal(message) {
    modalMessage.textContent = message;
    modalOverlay.classList.add('active');
}

// Close modal
function closeModal() {
    modalOverlay.classList.remove('active');
}

// Show alert message
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? 'linear-gradient(45deg, #28a745, #20c997)' : 'linear-gradient(45deg, #dc3545, #c82333)'};
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        max-width: 90%;
        text-align: center;
        animation: slideInDown 0.3s ease-out;
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;
    alertDiv.textContent = message;
    
    document.body.appendChild(alertDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        alertDiv.style.animation = 'slideOutUp 0.3s ease-out';
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 300);
    }, 5000);
}

// Scroll to tickets section
function scrollToTickets(matchInfo) {
    const ticketsSection = document.getElementById('tickets');
    const offsetTop = ticketsSection.offsetTop - 80;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    
    // Pre-select the match if possible
    setTimeout(() => {
        const matchOption = Array.from(matchSelect.options).find(option => 
            option.textContent.includes(matchInfo.split(' vs ')[0])
        );
        if (matchOption) {
            matchSelect.value = matchOption.value;
            matchSelect.dispatchEvent(new Event('change'));
        }
    }, 500);
}

// Initialize hover effects
function initializeHoverEffects() {
    // Add hover effects to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to match cards
    document.querySelectorAll('.match-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98) rotateY(5deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Add ripple effect to buttons
    document.querySelectorAll('.btn, .buy-ticket-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideOutUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .hamburger.active .bar:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active .bar:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }
    
    .hamburger.active .bar:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
    
    .match-price {
        text-align: center;
        margin: 1rem 0;
        padding: 1rem;
        background: rgba(0, 255, 136, 0.1);
        border-radius: 15px;
        border: 1px solid rgba(0, 255, 136, 0.3);
    }
    
    .price-label {
        display: block;
        font-size: 0.9rem;
        color: #cccccc;
        margin-bottom: 0.5rem;
    }
    
    .price-value {
        font-size: 1.8rem;
        font-weight: 900;
        color: #00ff88;
        text-shadow: 0 0 20px #00ff88;
    }
`;
document.head.appendChild(style);

// Add some Morocco-themed easter eggs
document.addEventListener('keydown', function(e) {
    // Konami code easter egg
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    window.konamiCode = window.konamiCode || [];
    window.konamiCode.push(e.keyCode);
    
    if (window.konamiCode.length > konamiCode.length) {
        window.konamiCode.shift();
    }
    
    if (JSON.stringify(window.konamiCode) === JSON.stringify(konamiCode)) {
        showModal(`
            🇲🇦 Morocco is ready for World Cup 2030! 🏆
            
            You've unlocked a special message!
            Morocco will host the most beautiful World Cup ever.
            
            Thank you for your support! ⚽
        `);
        window.konamiCode = [];
    }
});

// Add smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll-to-top functionality
window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        if (!document.querySelector('.scroll-to-top')) {
            const scrollBtn = document.createElement('button');
            scrollBtn.className = 'scroll-to-top';
            scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
            scrollBtn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 60px;
                height: 60px;
                background: linear-gradient(45deg, #ff0040, #00ff88);
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.5rem;
                box-shadow: 0 10px 30px rgba(0, 255, 136, 0.3);
                transition: all 0.3s ease;
                z-index: 1000;
                animation: fadeInUp 0.3s ease-out;
                backdrop-filter: blur(20px);
                border: 2px solid rgba(255, 255, 255, 0.2);
            `;
            
            scrollBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            scrollBtn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.1)';
                this.style.boxShadow = '0 15px 40px rgba(0, 255, 136, 0.5)';
            });
            
            scrollBtn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 10px 30px rgba(0, 255, 136, 0.3)';
            });
            
            document.body.appendChild(scrollBtn);
        }
    } else {
        const scrollBtn = document.querySelector('.scroll-to-top');
        if (scrollBtn) {
            scrollBtn.remove();
        }
    }
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect after page load
window.addEventListener('load', function() {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 150);
        }
    }, 1000);
});

// Add 3D tilt effect to cards
function addTiltEffect() {
    document.querySelectorAll('.match-card, .contact-card, .feature-card').forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });
}

// Initialize tilt effects
setTimeout(addTiltEffect, 1000);

// Add glow effect to interactive elements
function addGlowEffect() {
    document.querySelectorAll('.btn, .nav-link, .social-link').forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.5)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
}

// Initialize glow effects
setTimeout(addGlowEffect, 1000);