// email.js

// Initialize EmailJS and wire the contact form once DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    if (typeof emailjs === 'undefined') {
        console.error('EmailJS library not loaded. Make sure email.min.js is included before email.js');
        return;
    }

    // Initialize EmailJS with your public key (v4 signature)
    try {
        emailjs.init({ publicKey: 'nW6sGfCLVXUEuHU0h' });
    } catch (err) {
        console.warn('emailjs.init failed:', err);
    }

    // Select the contact form and status element
    const contactForm = document.getElementById('contact-form');
    const status = document.getElementById('status');

    if (!contactForm) {
        console.warn('Contact form with id "contact-form" not found.');
        return;
    }

    // Add submit event listener
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault(); // Prevent page reload

        // Send the form using EmailJS
        emailjs.sendForm('service_q20m2cv', 'template_jtjed0r', this)
            .then(function (response) {
                if (status) {
                    status.innerText = 'Message sent successfully! ✅';
                    status.style.color = 'green';
                }
                contactForm.reset(); // Reset the form
                console.log('SUCCESS!', response.status, response.text);
            }, function (error) {
                if (status) {
                    status.innerText = 'Oops! Something went wrong. ❌';
                    status.style.color = 'red';
                }
                console.error('FAILED...', error);
            });
    });
});
