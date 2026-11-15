// script.js

document.addEventListener("DOMContentLoaded", () => {
  // Join Us form
  const joinForm = document.getElementById("joinForm");
  if (joinForm) {
    joinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for joining us! We will contact you soon.");
      joinForm.reset();
    });
  }

  // Donation form
  const donationForm = document.getElementById("donationForm");
  if (donationForm) {
    donationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for your generous donation!");
      donationForm.reset();
    });
  }

  /// Contact Form submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(event) {
  event.preventDefault(); // prevent default form submission
  const name = contactForm.querySelector('input[type="text"]').value;
  alert(`Thank you, ${name}! Your message has been sent successfully.`);
  contactForm.reset();
});

});






