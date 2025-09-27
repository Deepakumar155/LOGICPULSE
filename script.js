document.addEventListener("DOMContentLoaded", () => {
  // Scroll animation
  const animatedSections = document.querySelectorAll(".animate");
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, {threshold:0.2}
  );
  animatedSections.forEach(section => observer.observe(section));

  // Mobile menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
});
