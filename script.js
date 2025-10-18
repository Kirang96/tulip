// Add a scroll event listener to the window
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    // Add the 'scrolled' class to the navbar when the page is scrolled down
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        // Remove the 'scrolled' class when at the top of the page
        navbar.classList.remove('scrolled');
    }
});