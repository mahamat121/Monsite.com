const bouton = document.getElementById("monBouton");

bouton.addEventListener("click", () => {
  alert("Bravo Arnimi ! tu as cliqué sur le bouton ");
});
// Animation des sections au scroll
const sections = document.querySelectorAll("section");

function revealSections() {
  const windowHeight = window.innerHeight;
  
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) { // Quand la section est presque visible
      section.classList.add("visible");
    }
  });
}

// Appel initial + événement scroll
revealSections();
window.addEventListener("scroll", revealSections);
