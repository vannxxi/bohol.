document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            // Remove 'active' class from all links
            navLinks.forEach(l => l.classList.remove("active"));
            
            // Add 'active' class to the clicked link
            link.classList.add("active");
        });
    });
});

function findNow() {
    const selectedPlace = document.getElementById('places').value;
  
    // If no place is selected, show an alert
    if (!selectedPlace) {
      alert("Please select a destination.");
      return;
    }
  
    // Add fade-out effect before redirect
    const images = document.querySelectorAll('.image-box img');
    
    // Apply the fade-out class to all images
    images.forEach(img => {
        img.classList.add('fade-out');
    });
    
    // After transition ends (1 second for fade-out duration), redirect to the appropriate page
    setTimeout(() => {
        if (selectedPlace === "MOUNTAIN") {
            window.location.href = "mountain.html";
        } else if (selectedPlace === "BEACH") {
            window.location.href = "beach-destination.html";
        }
    },); // Delay redirection by 1 second to allow fade-out transition to complete
}
function goNext() {
    alert("Next button clicked!");
  }
  