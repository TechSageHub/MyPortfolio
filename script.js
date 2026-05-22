function toggleMenu() {
  const nav = document.getElementById("nav-links");
  nav.classList.toggle("show");

  const btn = document.querySelector(".menu-toggle i");
  if (!btn) return;

  btn.classList.toggle("fa-bars");
  btn.classList.toggle("fa-times");
}

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("#nav-links a");
  const sections = document.querySelectorAll("main section[id]");
  const revealItems = document.querySelectorAll("[data-reveal]");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearSpan = document.getElementById("year");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      const nav = document.getElementById("nav-links");
      if (nav.classList.contains("show")) nav.classList.remove("show");

      const icon = document.querySelector(".menu-toggle i");
      if (icon) {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        const link = document.querySelector(`#nav-links a[href="#${id}"]`);
        navLinks.forEach((item) => item.classList.remove("active"));
        if (link) link.classList.add("active");
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -60px 0px" }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 60, 240)}ms`;
    revealObserver.observe(item);
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.style.color = "#7ef0d5";
      formStatus.textContent = "Thank you. Your message has been received and I will respond soon.";

      setTimeout(() => {
        contactForm.reset();
        formStatus.textContent = "";
      }, 3200);
    });
  }

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

function downloadCV(event) {
  event.preventDefault();
  alert("CV download is not linked yet. Add a cv.pdf file to the project folder and update the link.");
}
