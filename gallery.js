const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.getElementsByClassName("close")[0];

// Open modal on image click
document.querySelectorAll(".gallery-grid img").forEach(img => {
  img.addEventListener("click", function() {
    modal.style.display = "block";
    modalImg.src = this.src;
  });
});

// Close modal on X click
closeBtn.onclick = function() {
  modal.style.display = "none";
}

// Close modal on clicking outside image
modal.onclick = function(e) {
  if(e.target == modal) {
    modal.style.display = "none";
  }
}
