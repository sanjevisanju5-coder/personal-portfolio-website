
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function (event) {
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Button click effect
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function () {
            console.log('Portfolio button clicked!');
        });
    });

    // Scroll reveal animation
    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Automatic footer year
    const year = document.querySelector('#year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Welcome message
    console.log("Welcome to Sanjevi's Portfolio!");

});
