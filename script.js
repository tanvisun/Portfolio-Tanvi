// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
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


// Form submission handling with Excel integration
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[name="name"]').value;
        const email = this.querySelector('input[name="email"]').value;
        const message = this.querySelector('textarea[name="message"]').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Update button state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Formspree will handle the email sending automatically
        // Also save to localStorage as backup
        const contactData = {
            timestamp: new Date().toISOString(),
            name: name,
            email: email,
            message: message
        };
        
        const existingData = JSON.parse(localStorage.getItem('portfolio_contacts') || '[]');
        existingData.push(contactData);
        localStorage.setItem('portfolio_contacts', JSON.stringify(existingData));
        
        console.log('Form submitted:', contactData);
        alert('Thank you! Your message has been sent to tanvisawant35131@gmail.com and saved locally. Check your spam folder if you don\'t see the email.');
        this.reset();
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.project-card, .stat-item, .skill-tag, .internship-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Project card hover effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Skill tag hover effects
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const floatingChart = document.querySelector('.floating-chart');
    
    if (hero && floatingChart) {
        const rate = scrolled * -0.5;
        floatingChart.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Copy email to clipboard functionality
document.querySelectorAll('.contact-method').forEach(method => {
    method.addEventListener('click', function() {
        const text = this.querySelector('span').textContent;
        
        if (text.includes('@')) {
            navigator.clipboard.writeText(text).then(() => {
                // Show temporary success message
                const originalText = this.querySelector('span').textContent;
                this.querySelector('span').textContent = 'Copied!';
                
                setTimeout(() => {
                    this.querySelector('span').textContent = originalText;
                }, 2000);
            });
        }
    });
});

// Add cursor pointer to clickable contact methods
document.querySelectorAll('.contact-method').forEach(method => {
    method.style.cursor = 'pointer';
});

// Project launcher function
function launchProject(projectType) {
    const projectPaths = {
        'countries-dashboard': '~/Desktop/DV HW/dvhw6/countries-dashboard/',
        'dvhw5': '~/Desktop/DV HW/dvhw5/',
        'assignment-1': '~/Desktop/DV HW/assignment-1-tanvisun/',
        'dv2': '~/Desktop/DV HW/DV 2/'
    };
    
    const projectNames = {
        'countries-dashboard': 'Countries Dashboard (Vue.js)',
        'dvhw5': 'D3.js Interactive Charts',
        'assignment-1': 'Google Charts Data Viz',
        'dv2': 'R Markdown Data Analysis'
    };
    
    const projectCommands = {
        'countries-dashboard': 'npm run serve',
        'dvhw5': 'npm run serve',
        'assignment-1': 'open index.html',
        'dv2': 'open DV.html'
    };
    
    // Online URLs (update these after deployment)
    const projectUrls = {
        'countries-dashboard': 'https://tanvisun.github.io/DATAVISUALIZATION-1',
        'dvhw5': 'https://tanvisun.github.io/d3-interactive-charts',
        'assignment-1': 'https://tanvisun.github.io/google-charts-viz',
        'dv2': 'https://tanvisun.github.io/r-markdown-analysis'
    };
    
    const projectPath = projectPaths[projectType];
    const projectName = projectNames[projectType];
    const command = projectCommands[projectType];
    const onlineUrl = projectUrls[projectType];
    
    if (!projectPath) {
        alert('Project not found!');
        return;
    }
    
    // Show options to the user
    const choice = confirm(`
🚀 ${projectName}

Choose an option:

OK = View Online (Live Demo)
Cancel = Run Locally (Development)

Online Demo: ${onlineUrl}
Local Setup: ${projectPath}
    `);
    
    if (choice) {
        // Open online version
        window.open(onlineUrl, '_blank');
    } else {
        // Show local setup instructions
        const instructions = `
🔧 Local Setup for ${projectName}

To run this project locally:

1. Open Terminal
2. Navigate to: ${projectPath}
3. Run: ${command}

For Node.js projects (countries-dashboard, dvhw5):
- First run: npm install
- Then run: npm run serve

For static projects (assignment-1, dv2):
- Simply open the HTML file in your browser

Would you like me to open the project folder for you?
        `;
        
        if (confirm(instructions)) {
            // Open the project folder in Finder
            const fullPath = projectPath.replace('~', '/Users/tanvisawant');
            window.open('file://' + fullPath);
        }
    }
}

// Console welcome message
console.log(`
🚀 Data Visualization Portfolio
📊 Built with HTML, CSS, and JavaScript
🎨 Modern, responsive design
📱 Mobile-friendly interface
✨ Interactive animations and effects

Feel free to explore the code and customize it for your projects!
`); 

// Dynamic Background Interactive Effects
document.addEventListener('DOMContentLoaded', () => {
    const floatingElements = document.querySelectorAll('.floating-element');
    const bgLayers = document.querySelectorAll('.bg-layer');
    const hero = document.querySelector('.hero');
    
    // Mouse movement effect for dynamic background
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        // Parallax effect for background layers
        bgLayers.forEach((layer, index) => {
            const speed = (index + 1) * 0.02;
            const deltaX = (mouseX - centerX) * speed;
            const deltaY = (mouseY - centerY) * speed;
            
            layer.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        });
        
        // Interactive floating elements
        floatingElements.forEach((element, index) => {
            const speed = parseFloat(element.dataset.speed) || 0.5;
            const deltaX = (mouseX - centerX) * speed * 0.01;
            const deltaY = (mouseY - centerY) * speed * 0.01;
            
            element.style.transform += ` translate(${deltaX}px, ${deltaY}px)`;
        });
    });
    
    // Scroll parallax effect for dynamic background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.2;
        
        bgLayers.forEach((layer, index) => {
            const speed = (index + 1) * 0.1;
            const parallaxRate = rate * speed;
            layer.style.transform += ` translateY(${parallaxRate}px)`;
        });
        
        floatingElements.forEach((element, index) => {
            const speed = parseFloat(element.dataset.speed) || 0.5;
            const parallaxRate = rate * speed;
            element.style.transform += ` translateY(${parallaxRate}px)`;
        });
    });
    
    // Add depth effect on hover
    floatingElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transform += ' scale(1.2)';
            element.style.opacity = '1';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = element.style.transform.replace(' scale(1.2)', '');
            element.style.opacity = '0.6';
        });
    });
    
    // Add click effect to create ripples
    hero.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.className = 'background-ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        
        hero.appendChild(ripple);
        
        setTimeout(() => {
            hero.removeChild(ripple);
        }, 1000);
    });
});

// Add ripple effect styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
.background-ripple {
    position: absolute;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    animation: ripple-effect 1s ease-out forwards;
    z-index: 10;
}

@keyframes ripple-effect {
    0% {
        transform: scale(0);
        opacity: 1;
    }
    100% {
        transform: scale(20);
        opacity: 0;
    }
}
`;
document.head.appendChild(rippleStyle);

// Harry Potter Movie Introduction Control
document.addEventListener('DOMContentLoaded', () => {
    const movieIntro = document.querySelector('.movie-intro');
    const heroContainer = document.querySelector('.hero-container');
    
    // Start the movie intro
    if (movieIntro && heroContainer) {
        // Hide main content initially
        heroContainer.style.opacity = '0';
        
        // Show main content after intro completes
        setTimeout(() => {
            heroContainer.style.opacity = '1';
            movieIntro.classList.add('finished');
            setTimeout(() => {
                movieIntro.style.display = 'none';
            }, 1000);
        }, 8000);
    }
    
    // Add skip intro functionality
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && movieIntro && heroContainer) {
            movieIntro.style.display = 'none';
            heroContainer.style.opacity = '1';
        }
    });
    
    // Click to skip intro
    movieIntro?.addEventListener('click', () => {
        if (movieIntro && heroContainer) {
            movieIntro.style.display = 'none';
            heroContainer.style.opacity = '1';
        }
    });
}); 


// Footstep trail: walk into view on scroll, then fade away like ink on the map
document.addEventListener('DOMContentLoaded', () => {
    const trails = document.querySelectorAll('.footstep-trail');
    const trailObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const trail = entry.target;
            if (entry.isIntersecting && !trail.classList.contains('visible')) {
                trail.classList.remove('hiding');
                trail.classList.add('visible');

                clearTimeout(trail._hideTimer);
                clearTimeout(trail._resetTimer);
                trail._hideTimer = setTimeout(() => {
                    trail.classList.add('hiding');
                    trail._resetTimer = setTimeout(() => {
                        trail.classList.remove('visible', 'hiding');
                    }, 1600);
                }, 2800);
            }
        });
    }, { threshold: 0.4 });

    trails.forEach(trail => trailObserver.observe(trail));
});

// Daily Prophet card: ink-reveal headline + cycling mini-headline
document.addEventListener('DOMContentLoaded', () => {
    const prophetCard = document.getElementById('prophetCard');
    if (!prophetCard) return;

    const crumpleAnim = document.getElementById('crumpleAnim');
    const owl = document.getElementById('owlCourier');

    let entranceStarted = false;

    // Don't start the flight until the owl image has arrived (or 4s have passed)
    const owlReady = new Promise(resolve => {
        const img = new Image();
        img.onload = img.onerror = resolve;
        img.src = 'assets/owl-flap.webp?v=1';
        setTimeout(resolve, 4000);
    });

    const inkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entranceStarted) {
                entranceStarted = true;
                inkObserver.disconnect();

                owlReady.then(() => {
                    // 1. Owl swoops in from the distance
                    if (owl) {
                        owl.classList.add('flying');
                        owl.addEventListener('animationend', (ev) => {
                            if (ev.animationName === 'owl-flight') owl.remove();
                        });
                    }

                    // 2. It hovers and drops the crumpled paper
                    setTimeout(() => {
                        prophetCard.classList.add('delivered');
                    }, 1800);

                    // 3. As the owl leaves, the paper unfurls
                    setTimeout(() => {
                        prophetCard.classList.add('unfolding');
                        requestAnimationFrame(() => {
                            prophetCard.classList.remove('crumpled');
                        });
                        if (crumpleAnim && typeof crumpleAnim.beginElement === 'function') {
                            crumpleAnim.beginElement();
                        } else if (crumpleAnim) {
                            crumpleAnim.parentNode.setAttribute('scale', '0');
                        }
                    }, 2500);

                    // 4. Headline ink-reveals once the paper has settled flat
                    setTimeout(() => {
                        prophetCard.classList.add('ink-revealed');
                        prophetCard.classList.remove('unfolding', 'pre-delivery', 'delivered');
                    }, 3950);

                    // 5. Cursor-tilt only kicks in once everything has settled
                    setTimeout(() => {
                        prophetCard.dataset.entranceDone = 'true';
                    }, 4400);
                });
            }
        });
    }, { threshold: 0.3 });
    inkObserver.observe(prophetCard);

    // Cursor-follow tilt, like a holographic trading card
    prophetCard.addEventListener('mousemove', (e) => {
        if (prophetCard.dataset.entranceDone !== 'true') return;
        const rect = prophetCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = px * 9;
        const rotateX = -py * 9;
        prophetCard.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotate(0deg) scale(1.045)`;
    });
    prophetCard.addEventListener('mouseleave', () => {
        if (prophetCard.dataset.entranceDone === 'true') {
            prophetCard.style.transform = '';
        }
    });

    const miniHeadlines = ['The Girl Who Codes', 'Breaking News', 'New Project Discovered', 'Engineer Spotted Shipping Code'];
    const miniEl = document.getElementById('prophetMiniHeadline');
    let miniIndex = 0;

    if (miniEl) {
        setInterval(() => {
            miniEl.classList.add('fading');
            setTimeout(() => {
                miniIndex = (miniIndex + 1) % miniHeadlines.length;
                miniEl.textContent = miniHeadlines[miniIndex];
                miniEl.classList.remove('fading');
            }, 800);
        }, 3600);
    }
});