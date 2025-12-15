
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile nav if open
            const nav = document.getElementById('main-nav');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    });

    // Sticky header and scroll effects
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) { // Adjust scroll threshold as needed
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');

    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Testimonial Slider
    const testimonialSlider = document.querySelector('.testimonial-slider');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;

    function updateSlider() {
        testimonialSlider.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentIndex = parseInt(e.target.dataset.slide);
            updateSlider();
        });
    });

    // Auto-advance slider
    setInterval(() => {
        currentIndex = (currentIndex + 1) % testimonialCards.length;
        updateSlider();
    }, 5000); // Change slide every 5 seconds

    // Contact Form Submission (basic client-side simulation)
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Simulate form submission
            setTimeout(() => {
                formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
                formMessage.classList.add('success');
                formMessage.classList.remove('error');
                contactForm.reset();
            }, 1000); // Simulate network delay

            // In a real application, you would send this data to a server
            // fetch('/api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({
            //         name: document.getElementById('name').value,
            //         email: document.getElementById('email').value,
            //         message: document.getElementById('message').value,
            //     }),
            // })
            // .then(response => response.json())
            // .then(data => {
            //     if (data.success) {
            //         formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            //         formMessage.classList.add('success');
            //         formMessage.classList.remove('error');
            //         contactForm.reset();
            //     } else {
            //         formMessage.textContent = 'There was an error sending your message. Please try again.';
            //         formMessage.classList.add('error');
            //         formMessage.classList.remove('success');
            //     }
            // })
            // .catch(error => {
            //     formMessage.textContent = 'Network error. Please try again later.';
            //     formMessage.classList.add('error');
            //     formMessage.classList.remove('success');
            // });
        });
    }
});
