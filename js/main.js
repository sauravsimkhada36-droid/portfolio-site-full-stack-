// ===== PORTFOLIO WEBSITE MAIN JAVASCRIPT =====

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== SMOOTH SCROLLING =====
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== SCROLL ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all sections for scroll animations
    const sections = document.querySelectorAll('.section, .hero-section');
    sections.forEach(section => {
        section.classList.add('scroll-animate');
        observer.observe(section);
    });

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // ===== MOBILE NAVIGATION =====
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // ===== UTILITY FUNCTIONS =====
    
    // Function to add animation classes
    function addAnimationClass(element, className) {
        element.classList.add(className);
        setTimeout(() => {
            element.classList.remove(className);
        }, 1000);
    }

    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // ===== INITIAL ANIMATIONS =====
    
    // Add initial animation classes to hero section elements
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        // This will be enhanced when we add content to the hero section
        heroSection.classList.add('fade-in-up');
    }

    // ===== FULLSTACK SECTION FUNCTIONALITY =====
    
    // Learn More button functionality
    const learnMoreBtn = document.getElementById('learnMoreBtn');
    const additionalDetails = document.getElementById('additionalDetails');
    
    if (learnMoreBtn && additionalDetails) {
        learnMoreBtn.addEventListener('click', function() {
            const isExpanded = additionalDetails.style.display !== 'none';
            
            if (isExpanded) {
                // Hide details
                additionalDetails.style.display = 'none';
                this.innerHTML = '<i class="fas fa-plus me-2"></i>Learn More';
                this.classList.remove('expanded');
            } else {
                // Show details
                additionalDetails.style.display = 'block';
                this.innerHTML = '<i class="fas fa-minus me-2"></i>Show Less';
                this.classList.add('expanded');
                
                // Add animation to benefit items
                const benefitItems = additionalDetails.querySelectorAll('.benefit-item');
                benefitItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        item.style.transition = 'all 0.6s ease';
                        
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 100);
                    }, index * 200);
                });
            }
        });
    }

    // ===== TIMELINE ANIMATIONS =====
    
    // Create timeline observer for staggered animations
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 200); // Stagger the animations
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });

    // ===== HTML EDITOR FUNCTIONALITY =====
    
    // HTML Code Editor with live preview
    const htmlCodeEditor = document.getElementById('htmlCodeEditor');
    const htmlPreview = document.getElementById('htmlPreview');
    const resetHtmlBtn = document.getElementById('resetHtmlBtn');
    
    if (htmlCodeEditor && htmlPreview) {
        // Initial preview
        updateHtmlPreview();
        
        // Live preview on input
        htmlCodeEditor.addEventListener('input', updateHtmlPreview);
        
        // Reset button functionality
        if (resetHtmlBtn) {
            resetHtmlBtn.addEventListener('click', function() {
                htmlCodeEditor.value = `<h1>Hello World!</h1>
<p>This is a paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>
<ul>
    <li>List item 1</li>
    <li>List item 2</li>
</ul>`;
                updateHtmlPreview();
            });
        }
    }
    
    // Function to update HTML preview
    function updateHtmlPreview() {
        if (htmlPreview) {
            const htmlCode = htmlCodeEditor.value;
            htmlPreview.innerHTML = htmlCode;
        }
    }
    
    // HTML Template functionality
    const templateCards = document.querySelectorAll('.template-card');
    
    templateCards.forEach(card => {
        const templateType = card.getAttribute('data-template');
        const useButton = card.querySelector('.btn');
        
        if (useButton) {
            useButton.addEventListener('click', function() {
                loadHtmlTemplate(templateType);
            });
        }
    });
    
    // Function to load HTML templates
    function loadHtmlTemplate(templateType) {
        let templateCode = '';
        
        switch(templateType) {
            case 'basic':
                templateCode = `<!DOCTYPE html>
<html>
<head>
    <title>Basic Page</title>
</head>
<body>
    <header>
        <h1>Welcome to My Page</h1>
        <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>
    
    <main>
        <section id="home">
            <h2>Home Section</h2>
            <p>This is the main content area.</p>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 My Website</p>
    </footer>
</body>
</html>`;
                break;
                
            case 'form':
                templateCode = `<form>
    <div>
        <label for="name">Full Name:</label>
        <input type="text" id="name" name="name" required>
    </div>
    
    <div>
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
    </div>
    
    <div>
        <label for="message">Message:</label>
        <textarea id="message" name="message" rows="4" required></textarea>
    </div>
    
    <div>
        <label for="country">Country:</label>
        <select id="country" name="country">
            <option value="">Select a country</option>
            <option value="us">United States</option>
            <option value="ca">Canada</option>
            <option value="uk">United Kingdom</option>
        </select>
    </div>
    
    <button type="submit">Send Message</button>
</form>`;
                break;
                
            case 'table':
                templateCode = `<table border="1">
    <thead>
        <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Laptop</td>
            <td>$999</td>
            <td>15</td>
            <td>Electronics</td>
        </tr>
        <tr>
            <td>Mouse</td>
            <td>$25</td>
            <td>50</td>
            <td>Accessories</td>
        </tr>
        <tr>
            <td>Keyboard</td>
            <td>$75</td>
            <td>30</td>
            <td>Accessories</td>
        </tr>
    </tbody>
</table>`;
                break;
        }
        
        if (htmlCodeEditor && templateCode) {
            htmlCodeEditor.value = templateCode;
            updateHtmlPreview();
            
            // Scroll to editor
            htmlCodeEditor.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    // ===== CSS INTERACTIVE BOX MODEL =====
    
    // Box model controls
    const contentWidthSlider = document.getElementById('contentWidth');
    const contentHeightSlider = document.getElementById('contentHeight');
    const paddingSlider = document.getElementById('paddingValue');
    const borderSlider = document.getElementById('borderValue');
    const marginSlider = document.getElementById('marginValue');
    
    const interactiveBox = document.getElementById('interactiveBox');
    const totalWidthSpan = document.getElementById('totalWidth');
    const totalHeightSpan = document.getElementById('totalHeight');
    const totalAreaSpan = document.getElementById('totalArea');
    
    // Function to update box model
    function updateBoxModel() {
        if (!interactiveBox) return;
        
        const contentWidth = parseInt(contentWidthSlider.value);
        const contentHeight = parseInt(contentHeightSlider.value);
        const padding = parseInt(paddingSlider.value);
        const border = parseInt(borderSlider.value);
        const margin = parseInt(marginSlider.value);
        
        // Calculate total dimensions
        const totalWidth = contentWidth + (padding * 2) + (border * 2) + (margin * 2);
        const totalHeight = contentHeight + (padding * 2) + (border * 2) + (margin * 2);
        
        // Apply styles to interactive box
        interactiveBox.style.width = `${contentWidth}px`;
        interactiveBox.style.height = `${contentHeight}px`;
        interactiveBox.style.padding = `${padding}px`;
        interactiveBox.style.border = `${border}px solid var(--primary-gold)`;
        interactiveBox.style.margin = `${margin}px`;
        
        // Update property displays
        if (totalWidthSpan) totalWidthSpan.textContent = `${totalWidth}px`;
        if (totalHeightSpan) totalHeightSpan.textContent = `${totalHeight}px`;
        if (totalAreaSpan) totalAreaSpan.textContent = `${(totalWidth * totalHeight).toLocaleString()}px²`;
        
        // Update control values
        updateControlValues();
    }
    
    // Function to update control value displays
    function updateControlValues() {
        const controls = document.querySelectorAll('.control-value');
        const sliders = document.querySelectorAll('.form-range');
        
        controls.forEach((control, index) => {
            if (sliders[index]) {
                control.textContent = `${sliders[index].value}px`;
            }
        });
    }
    
    // Add event listeners to sliders
    if (contentWidthSlider) contentWidthSlider.addEventListener('input', updateBoxModel);
    if (contentHeightSlider) contentHeightSlider.addEventListener('input', updateBoxModel);
    if (paddingSlider) paddingSlider.addEventListener('input', updateBoxModel);
    if (borderSlider) borderSlider.addEventListener('input', updateBoxModel);
    if (marginSlider) marginSlider.addEventListener('input', updateBoxModel);
    
    // Initialize box model
    updateBoxModel();

    // ===== DARK/LIGHT MODE TOGGLE =====
    
    const themeToggle = document.getElementById('themeToggle');
    const toggleText = themeToggle ? themeToggle.querySelector('.toggle-text') : null;
    const toggleIcon = themeToggle ? themeToggle.querySelector('i') : null;
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-mode', savedTheme === 'dark');
    updateThemeToggleButton(savedTheme);
    
    // Theme toggle functionality
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            const theme = isDarkMode ? 'dark' : 'light';
            
            localStorage.setItem('theme', theme);
            updateThemeToggleButton(theme);
        });
    }
    
    function updateThemeToggleButton(theme) {
        if (toggleText && toggleIcon) {
            if (theme === 'dark') {
                toggleText.textContent = 'Switch to Light Mode';
                toggleIcon.className = 'fas fa-moon me-2';
            } else {
                toggleText.textContent = 'Switch to Dark Mode';
                toggleIcon.className = 'fas fa-sun me-2';
            }
        }
    }

    // ===== FORM VALIDATION =====
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Real-time validation
        const formInputs = contactForm.querySelectorAll('input, textarea');
        
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    validateField(this);
                }
            });
        });
        
        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            formInputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                // Show success message
                const successMessage = document.getElementById('successMessage');
                if (successMessage) {
                    successMessage.style.display = 'block';
                    
                    // Reset form after delay
                    setTimeout(() => {
                        contactForm.reset();
                        successMessage.style.display = 'none';
                        formInputs.forEach(input => {
                            input.classList.remove('is-valid', 'is-invalid');
                            const errorElement = document.getElementById(input.name + 'Error');
                            if (errorElement) {
                                errorElement.classList.remove('show');
                            }
                        });
                    }, 3000);
                }
            }
        });
    }
    
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        const errorElement = document.getElementById(fieldName + 'Error');
        let isValid = true;
        let errorMessage = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required.';
        }
        
        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }
        
        // Phone validation
        if (fieldName === 'phone' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number.';
            }
        }
        
        // URL validation
        if (fieldName === 'website' && value) {
            try {
                new URL(value);
            } catch {
                isValid = false;
                errorMessage = 'Please enter a valid URL.';
            }
        }
        
        // Name validation
        if (fieldName === 'fullName' && value) {
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long.';
            }
        }
        
        // Message validation
        if (fieldName === 'message' && value) {
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters long.';
            }
        }
        
        // Terms validation
        if (fieldName === 'terms') {
            if (!field.checked) {
                isValid = false;
                errorMessage = 'You must agree to the terms and conditions.';
            }
        }
        
        // Update field styling and error message
        field.classList.remove('is-valid', 'is-invalid');
        field.classList.add(isValid ? 'is-valid' : 'is-invalid');
        
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.classList.toggle('show', !isValid);
        }
        
        return isValid;
    }

    // ===== PERFORMANCE OPTIMIZATION =====
    
    // Throttle scroll events for better performance
    let ticking = false;
    
    function updateOnScroll() {
        // Update scroll-based animations here
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);

    // ===== CONSOLE LOG FOR DEVELOPMENT =====
    console.log('Portfolio website JavaScript loaded successfully!');
    console.log('Ready to implement interactive features...');
});

// ===== EXPORT FUNCTIONS FOR FUTURE USE =====
window.PortfolioUtils = {
    addAnimationClass: function(element, className) {
        element.classList.add(className);
        setTimeout(() => {
            element.classList.remove(className);
        }, 1000);
    },
    
    isInViewport: function(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

// ===== DOM MANIPULATION FUNCTIONS =====

let counter = 0;
const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
let colorIndex = 0;

// DOM Manipulation Demo Functions
function changeText() {
    const demoBox = document.getElementById('demoBox');
    if (demoBox) {
        const texts = [
            '<h6>Text Changed!</h6><p>JavaScript can dynamically update content.</p>',
            '<h6>Another Update!</h6><p>DOM manipulation is powerful and flexible.</p>',
            '<h6>Interactive Box</h6><p>Click buttons below to see DOM manipulation in action!</p>'
        ];
        const randomText = texts[Math.floor(Math.random() * texts.length)];
        demoBox.innerHTML = randomText;
    }
}

function changeColor() {
    const demoBox = document.getElementById('demoBox');
    if (demoBox) {
        demoBox.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    }
}

function addClass() {
    const demoBox = document.getElementById('demoBox');
    if (demoBox) {
        demoBox.classList.add('animate');
        setTimeout(() => {
            demoBox.classList.remove('animate');
        }, 1000);
    }
}

// Counter Functions
function incrementCounter() {
    counter++;
    updateCounterDisplay();
}

function decrementCounter() {
    counter--;
    updateCounterDisplay();
}

function resetCounter() {
    counter = 0;
    updateCounterDisplay();
}

function updateCounterDisplay() {
    const counterValue = document.getElementById('counterValue');
    if (counterValue) {
        counterValue.textContent = counter;
        
        // Add animation
        counterValue.style.transform = 'scale(1.2)';
        setTimeout(() => {
            counterValue.style.transform = 'scale(1)';
        }, 200);
    }
}
