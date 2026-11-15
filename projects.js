// Redirect all "Donate Now" buttons to donation.html
document.querySelectorAll(".donate").forEach(button => {
  button.addEventListener("click", () => {
    window.location.href = "donation.html";  // replace with your donation page filename
  });
});

// Redirect "Join Us Today" button in footer
const joinBtn = document.querySelector(".footer .donate");
if (joinBtn) {
  joinBtn.addEventListener("click", () => {
    window.location.href = "join.html"; // replace with your join page filename
  });
}
