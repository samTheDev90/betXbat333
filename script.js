document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Image Slider Logic
    const sliderContainer = document.getElementById('slider');
    const slides = document.querySelectorAll('.slide');
    let currentIndex = 0;
    const slideCount = slides.length;

    // Auto-slide every 4 seconds
    setInterval(() => {
        if(slideCount > 1) {
            currentIndex = (currentIndex + 1) % slideCount;
            sliderContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
    }, 4000);

    // 2. Mobile Menu Toggle 
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Simple display toggle for mobile
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.background = 'var(--primary-pink)';
                navLinks.style.width = '100%';
                navLinks.style.left = '0';
                navLinks.style.top = '100px';
                navLinks.style.zIndex = '100';
            }
        });
    }

    // 3. 'One Click Bet' Dummy Toggle Functionality
    const toggleBtn = document.querySelector('.toggle-btn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            if(this.classList.contains('active')) {
                this.style.backgroundColor = '#4caf50'; // Green when active
            } else {
                this.style.backgroundColor = '#333'; // Default dark
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Image Slider Logic ---
    const sliderContainer = document.getElementById('slider');
    const slides = document.querySelectorAll('.slide');
    let currentIndex = 0;
    const slideCount = slides.length;

    // Auto-slide every 4 seconds
    setInterval(() => {
        if(slideCount > 1) {
            currentIndex = (currentIndex + 1) % slideCount;
            sliderContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
    }, 4000);

    // --- 2. Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-links');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            } else {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.background = 'var(--primary-pink)';
                navMenu.style.width = '100%';
                navMenu.style.left = '0';
                navMenu.style.top = '100px';
                navMenu.style.zIndex = '100';
            }
        });
    }

    // --- 3. 'One Click Bet' Dummy Toggle ---
    const toggleBtn = document.querySelector('.toggle-btn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            if(this.classList.contains('active')) {
                this.style.backgroundColor = '#4caf50'; // Green when active
            } else {
                this.style.backgroundColor = '#333'; // Default dark
            }
        });
    }

    // --- 4. Navigation Links Active State ---
    const navLinks = document.querySelectorAll('.nav-links li a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent the page from jumping to the top if the link is just '#'
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
            
            // Remove the 'active' class from ALL links
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // Add the 'active' class to the EXACT link you just clicked
            this.classList.add('active');
        });
    });

    // --- 5. Random 4-Digit Captcha Generator ---
    // This targets the <strong> tag inside the .captcha-box from your HTML
    const captchaNumber = document.querySelector('.captcha-box strong');
    
    if (captchaNumber) {
        // Generates a random number between 1000 and 9999
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        captchaNumber.textContent = randomCode;
    }
});