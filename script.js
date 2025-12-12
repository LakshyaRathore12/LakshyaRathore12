// Script for scroll animations and interactions

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Intersection Observer for Scroll Animations
    // This makes elements "fade in" as you scroll down
    const observerOptions = {
        threshold: 0.1 // Trigger when 10% of element is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);

    // Select elements to animate
    const hiddenElements = document.querySelectorAll('.hidden');
    // Also add animation class to sections
    const sections = document.querySelectorAll('section');
    
    hiddenElements.forEach(el => observer.observe(el));
    sections.forEach(el => {
        el.classList.add('hidden');
        observer.observe(el);
    });

    // 3. Hover effect for Title (Dynamic interaction)
    const nameElement = document.querySelector('.name');
    nameElement.addEventListener('mouseover', () => {
        nameElement.style.color = '#64ffda'; // Change to accent color
    });
    nameElement.addEventListener('mouseout', () => {
        nameElement.style.color = '#e6f1ff'; // Revert
    });

    console.log("Portfolio loaded successfully. Welcome, Lakshya!");
});