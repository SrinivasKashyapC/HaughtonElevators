// Initialize AOS (Animate On Scroll) library
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// DOM elements
const navbar = document.querySelector('.navbar');
const backToTopBtn = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const counters = document.querySelectorAll('.counter');
const statNumbers = document.querySelectorAll('.stat-number');
const sections = document.querySelectorAll('section[id]');

// Navbar scroll effect
window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        backToTopBtn.style.display = 'block';
    } else {
        navbar.classList.remove('scrolled');
        backToTopBtn.style.display = 'none';
    }
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Update active nav link
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        this.classList.add('active');
        
        // Close mobile menu if open
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }
    });
});

// Back to top button functionality
backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Counter animation function
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16); // 60 FPS
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
            element.classList.add('counter-animate');
        }
    };
    
    updateCounter();
}

// Intersection Observer for counter animations
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            
            // Reset counter before animation
            counter.textContent = '0';
            
            // Start animation with delay
            setTimeout(() => {
                animateCounter(counter, target, 2000);
            }, 200);
            
            // Stop observing this element
            counterObserver.unobserve(counter);
        }
    });
}, observerOptions);

// Observe all counters
counters.forEach(counter => {
    counterObserver.observe(counter);
});

// Observe stat numbers in about section
statNumbers.forEach(statNumber => {
    counterObserver.observe(statNumber);
});

// Floor Indicator Functionality
const floorIndicator = document.getElementById('floorIndicator');
const floorNumber = document.querySelector('.floor-number');
const floorElevator = document.querySelector('.floor-elevator');

// Define sections and their corresponding floor numbers
const sectionFloors = [
    { section: 'home', floor: '1st', name: 'Ground' },
    { section: 'about', floor: '2nd', name: 'About' },
    { section: 'products', floor: '3rd', name: 'Products' },
    { section: 'services', floor: '4th', name: 'Services' },
    { section: 'why-choose-us', floor: '5th', name: 'Features' },
    { section: 'contact', floor: '6th', name: 'Contact' }
];

let currentFloor = 0;
let isFloorChanging = false;

// Function to update floor indicator
function updateFloorIndicator(newFloor) {
    if (newFloor !== currentFloor && !isFloorChanging) {
        isFloorChanging = true;
        
        // Add animation class
        floorIndicator.classList.add('floor-change');
        
        // Update floor number with delay for animation
        setTimeout(() => {
            floorNumber.textContent = sectionFloors[newFloor].floor;
            currentFloor = newFloor;
        }, 200);
        
        // Remove animation class and reset flag
        setTimeout(() => {
            floorIndicator.classList.remove('floor-change');
            isFloorChanging = false;
        }, 600);
    }
}

// Enhanced section observer for floor indicator
const floorObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');
            const floorIndex = sectionFloors.findIndex(item => item.section === sectionId);
            
            if (floorIndex !== -1) {
                updateFloorIndicator(floorIndex);
                
                // Show floor indicator
                floorIndicator.classList.add('visible');
            }
        }
    });
}, {
    threshold: 0.3,
    rootMargin: '-80px 0px -80px 0px'
});

// Observe sections for floor indicator
sections.forEach(section => {
    floorObserver.observe(section);
});

// Hide floor indicator when scrolling to top
window.addEventListener('scroll', function() {
    if (window.scrollY < 200) {
        floorIndicator.classList.remove('visible');
    }
});

// Active navigation link based on scroll position
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');
            const correspondingNavLink = document.querySelector(`a[href="#${sectionId}"]`);
            
            // Remove active class from all nav links
            navLinks.forEach(link => link.classList.remove('active'));
            
            // Add active class to current section's nav link
            if (correspondingNavLink) {
                correspondingNavLink.classList.add('active');
            }
        }
    });
}, {
    threshold: 0.3,
    rootMargin: '-80px 0px -80px 0px'
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Parallax effect for stats section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-background');
    
    parallaxElements.forEach(element => {
        const rate = scrolled * -0.5;
        element.style.transform = `translateY(${rate}px)`;
    });
});

// Product Slider Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.product-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Function to show specific slide
function showSlide(index) {
    // Ensure index is within bounds
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;
    
    // Remove active class from all slides and dots
    slides.forEach(slide => {
        slide.classList.remove('active', 'prev');
    });
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Add active class to current slide and dot
    if (slides[index]) {
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    currentSlide = index;
}

// Function to go to next slide
function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
}

// Function to go to previous slide
function prevSlide() {
    const prevIndex = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    showSlide(prevIndex);
}

// Event listeners for navigation buttons
if (nextBtn) {
    nextBtn.addEventListener('click', function(e) {
        e.preventDefault();
        nextSlide();
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', function(e) {
        e.preventDefault();
        prevSlide();
    });
}

// Event listeners for dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', function(e) {
        e.preventDefault();
        showSlide(index);
    });
});

// Initialize slider when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (slides.length > 0) {
        showSlide(0); // Show first slide
        console.log('Slider initialized with', slides.length, 'slides');
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    }
});

// Customization Modal Functionality
const modal = document.getElementById('customizationModal');
const modalSlider = document.getElementById('modalSlider');
const modalSlides = document.querySelectorAll('.modal-slide');
const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const viewDetailsButtons = document.querySelectorAll('.view-details-btn');

let currentModalSlide = 0;

// Function to show specific modal slide
function showModalSlide(index) {
    console.log('Showing modal slide:', index, 'of', modalSlides.length);
    
    // Ensure index is within bounds
    if (index >= modalSlides.length) index = 0;
    if (index < 0) index = modalSlides.length - 1;
    
    // Remove active and prev classes from all slides
    modalSlides.forEach((slide, i) => {
        slide.classList.remove('active', 'prev');
        console.log('Slide', i, 'classes removed');
    });
    
    // Add active class to current slide
    if (modalSlides[index]) {
        modalSlides[index].classList.add('active');
        console.log('Slide', index, 'set to active');
    }
    
    currentModalSlide = index;
    console.log('Current modal slide updated to:', currentModalSlide);
}

// Function to go to next modal slide
function nextModalSlide() {
    console.log('🔴 Next slide function called - current:', currentModalSlide);
    const nextIndex = (currentModalSlide + 1) % modalSlides.length;
    console.log('🔴 Moving to slide:', nextIndex);
    showModalSlide(nextIndex);
}

// Function to go to previous modal slide
function prevModalSlide() {
    console.log('🔵 Previous slide function called - current:', currentModalSlide);
    const prevIndex = currentModalSlide === 0 ? modalSlides.length - 1 : currentModalSlide - 1;
    console.log('🔵 Moving to slide:', prevIndex);
    showModalSlide(prevIndex);
}

// Function to open modal
function openModal(slideIndex = 0) {
    console.log('Opening modal with slide:', slideIndex);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    showModalSlide(slideIndex);
    
    // Setup navigation buttons when modal opens
    setTimeout(() => {
        setupModalNavigation();
        console.log('Modal navigation setup complete');
    }, 100);
}

// Function to close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event listeners for view details buttons
viewDetailsButtons.forEach((button, index) => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const cardIndex = parseInt(this.getAttribute('data-card')) || index;
        openModal(cardIndex);
    });
});

// Event listeners for modal navigation
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

// Enhanced modal navigation with multiple fallback methods
function setupModalNavigation() {
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');
    
    console.log('Setting up modal navigation:', {prev: prevBtn, next: nextBtn});
    
    if (prevBtn) {
        // Remove any existing listeners
        prevBtn.replaceWith(prevBtn.cloneNode(true));
        const newPrevBtn = document.getElementById('modalPrev');
        
        newPrevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🔵 Previous button clicked!');
            prevModalSlide();
        });
        
        newPrevBtn.addEventListener('mousedown', function(e) {
            e.preventDefault();
            console.log('🔵 Previous button mousedown!');
        });
        
        newPrevBtn.style.pointerEvents = 'auto';
        newPrevBtn.style.cursor = 'pointer';
        console.log('Previous button setup complete');
    }
    
    if (nextBtn) {
        // Remove any existing listeners
        nextBtn.replaceWith(nextBtn.cloneNode(true));
        const newNextBtn = document.getElementById('modalNext');
        
        newNextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🔴 Next button clicked!');
            nextModalSlide();
        });
        
        newNextBtn.addEventListener('mousedown', function(e) {
            e.preventDefault();
            console.log('🔴 Next button mousedown!');
        });
        
        newNextBtn.style.pointerEvents = 'auto';
        newNextBtn.style.cursor = 'pointer';
        console.log('Next button setup complete');
    }
}

// Call setup when modal is opened
setupModalNavigation();

// Close modal when clicking backdrop
if (modal) {
    modal.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-backdrop') || e.target === modal) {
            closeModal();
        }
    });
}

// Keyboard navigation for modal
document.addEventListener('keydown', function(e) {
    if (modal.classList.contains('active')) {
        switch(e.key) {
            case 'Escape':
                closeModal();
                break;
            case 'ArrowRight':
                nextModalSlide();
                break;
            case 'ArrowLeft':
                prevModalSlide();
                break;
        }
    }
});

// Touch/Swipe functionality for modal
let modalTouchStartX = 0;
let modalTouchEndX = 0;

if (modalSlider) {
    modalSlider.addEventListener('touchstart', function(e) {
        modalTouchStartX = e.changedTouches[0].screenX;
    });

    modalSlider.addEventListener('touchend', function(e) {
        modalTouchEndX = e.changedTouches[0].screenX;
        handleModalSwipe();
    });
}

function handleModalSwipe() {
    const swipeThreshold = 50;
    const diff = modalTouchStartX - modalTouchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left, show next slide
            nextModalSlide();
        } else {
            // Swiped right, show previous slide
            prevModalSlide();
        }
    }
}

// Initialize modal slides
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - checking modal elements...');
    console.log('Modal:', modal);
    console.log('Modal Prev:', modalPrev);
    console.log('Modal Next:', modalNext);
    console.log('Modal Slides:', modalSlides.length);
    
    if (modalSlides.length > 0) {
        showModalSlide(0);
        console.log('Modal initialized with', modalSlides.length, 'slides');
    }
    
    // Double-check button event listeners after DOM is ready
    setTimeout(() => {
        const prevBtn = document.getElementById('modalPrev');
        const nextBtn = document.getElementById('modalNext');
        
        console.log('Rechecking buttons - Prev:', prevBtn, 'Next:', nextBtn);
        
        // Re-add event listeners if needed
        if (prevBtn && !prevBtn.hasAttribute('data-listener-added')) {
            prevBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Previous button clicked (backup listener)');
                prevModalSlide();
            });
            prevBtn.setAttribute('data-listener-added', 'true');
        }
        
        if (nextBtn && !nextBtn.hasAttribute('data-listener-added')) {
            nextBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Next button clicked (backup listener)');
                nextModalSlide();
            });
            nextBtn.setAttribute('data-listener-added', 'true');
        }
    }, 100);
});

// Touch/Swipe functionality for mobile
let touchStartX = 0;
let touchEndX = 0;

const slider = document.querySelector('.products-slider');

if (slider) {
    slider.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left, show next slide
            nextSlide();
        } else {
            // Swiped right, show previous slide
            prevSlide();
        }
    }
}

// Service card animations
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.service-icon');
        icon.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.service-icon');
        icon.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Feature items hover effect
const featureItems = document.querySelectorAll('.feature-item');

featureItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.feature-icon');
        icon.style.transform = 'scale(1.1)';
    });
    
    item.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.feature-icon');
        icon.style.transform = 'scale(1)';
    });
});

// Form submission (if you add a contact form later)
function handleFormSubmission(formData) {
    // This function can be extended when you add a contact form
    console.log('Form submitted:', formData);
    
    // Show success message
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Handle close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }
    }, 5000);
}

// Loading animation for images
const images = document.querySelectorAll('img');

images.forEach(img => {
    if (!img.complete) {
        img.classList.add('loading');
        img.addEventListener('load', function() {
            this.classList.remove('loading');
        });
    }
});

// Lazy loading for images (intersection observer)
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.classList.remove('loading');
                imageObserver.unobserve(img);
            }
        }
    });
});

// Add loading states and lazy loading to images with placeholders
document.querySelectorAll('img[src*="["]').forEach(img => {
    img.classList.add('loading');
    // You can replace this with actual image URLs when available
});

// Smooth reveal animations for elements
const revealElements = document.querySelectorAll('.service-card, .product-card, .feature-item');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
});

// CTA button interaction
const ctaButton = document.querySelector('.cta-button');

if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Scroll to quotation section
        const quotationSection = document.getElementById('quotation');
        if (quotationSection) {
            quotationSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Show notification
        showNotification('Please tell us about your elevator requirements below!', 'info');
    });
}

// Navbar mobile menu handling
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener('click', function() {
        // Add a small delay to allow Bootstrap's collapse to work
        setTimeout(() => {
            if (navbarCollapse.classList.contains('show')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        }, 100);
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
                document.body.style.overflow = 'auto';
            }
        });
    });
}

// Performance optimization: Debounced scroll handler
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
    // Handle scroll-based animations here if needed
    const scrolled = window.pageYOffset;
    
    // Add any additional scroll-based animations
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const heroBackground = heroSection.querySelector('.hero-background');
        if (heroBackground && scrolled < window.innerHeight) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
}, 16); // ~60 FPS

window.addEventListener('scroll', optimizedScrollHandler);

// Initialize tooltips (if Bootstrap is available)
document.addEventListener('DOMContentLoaded', function() {
    // Initialize any tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    if (typeof bootstrap !== 'undefined') {
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
});

// Preloader (optional - uncomment if you want a loading screen)
/*
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});
*/

// Console message for developers
console.log('%c🏢 Haughton Elevators Website', 'color: #FFC300; font-size: 24px; font-weight: bold;');
console.log('%cInnovating Heights Since 2000', 'color: #666; font-size: 14px;');
console.log('%cWebsite loaded successfully! 🚀', 'color: #28a745; font-size: 12px;');
