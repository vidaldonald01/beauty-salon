// Change this to the salon's WhatsApp number (country code, no + or spaces)
const WHATSAPP_NUMBER = "2348135297989";

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Reveal cards on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Booking form: no past dates, send to WhatsApp
const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().split("T")[0];

document.getElementById("booking-form").addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const text =
    `Hello Glamora, I would like to book an appointment.\n` +
    `Name: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\n` +
    `Date: ${d.date}\nTime: ${d.time}\n` +
    `Request: ${d.message || "None"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();