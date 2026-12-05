// Update these links with your own public contact profiles.
const contactDetails = {
  email: "",       // Example: "alka@example.com"
  linkedin: "",    // Example: "https://www.linkedin.com/in/your-profile/"
  github: ""       // Example: "https://github.com/your-username"
};

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Profile photo preview. The selected photo stays local in your browser.
const photoInput = document.getElementById("photoInput");
const profileImage = document.getElementById("profileImage");
const photoPlaceholder = document.getElementById("photoPlaceholder");

photoInput.addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("Please choose an image file.");
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    profileImage.src = e.target.result;
    profileImage.hidden = false;
    photoPlaceholder.hidden = true;
  };
  reader.readAsDataURL(file);
});

// Add contact links only when supplied above.
if (contactDetails.email) {
  const emailLink = document.getElementById("emailLink");
  emailLink.href = `mailto:${contactDetails.email}`;
  emailLink.textContent = `${contactDetails.email} ↗`;
}
if (contactDetails.linkedin) {
  const link = document.getElementById("linkedinLink");
  link.href = contactDetails.linkedin;
  link.textContent = "LinkedIn profile ↗";
}
if (contactDetails.github) {
  const link = document.getElementById("githubLink");
  link.href = contactDetails.github;
  link.textContent = "GitHub profile ↗";
}
