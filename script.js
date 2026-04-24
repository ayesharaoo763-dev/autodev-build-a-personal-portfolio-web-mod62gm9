// Add event listener to all buttons
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Button clicked!');
    });
});

// Add smooth scroll navigation
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.addEventListener('click', () => {
        section.scrollIntoView({ behavior: 'smooth' });
    });
});
