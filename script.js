const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const revealItems = document.querySelectorAll(".reveal");
const slides = document.querySelectorAll(".project-slide");
const prevButton = document.querySelector(".slider-btn.prev");
const nextButton = document.querySelector(".slider-btn.next");
const form = document.querySelector("form");
const formStatus = document.querySelector(".form-status");

let activeSlide = 0;

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks?.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const setActiveNav = () => {
  const scrollPosition = window.scrollY + 160;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);

    if (!link) {
      return;
    }

    if (scrollPosition >= top && scrollPosition < top + height) {
      navItems.forEach((navItem) => navItem.classList.remove("active"));
      link.classList.add("active");
    }
  });
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const showSlide = (index) => {
  slides.forEach((slide) => slide.classList.remove("active"));
  activeSlide = (index + slides.length) % slides.length;
  slides[activeSlide].classList.add("active");
};

prevButton?.addEventListener("click", () => showSlide(activeSlide - 1));
nextButton?.addEventListener("click", () => showSlide(activeSlide + 1));

setInterval(() => {
  if (slides.length > 1) {
    showSlide(activeSlide + 1);
  }
}, 6000);

form?.addEventListener("submit", async function (e) {
  e.preventDefault();

  const button = form.querySelector("button");
  const originalText = button.textContent;
  const data = new FormData(form);

  button.textContent = "Sending...";
  button.disabled = true;

  if (formStatus) {
    formStatus.textContent = "";
  }

  try {
    const response = await fetch("https://formspree.io/f/xeevnkzq", {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json"
      }
    });

    if (response.ok) {
      if (formStatus) {
        formStatus.textContent = "Message sent successfully.";
      }
      alert("Message sent successfully!");
      form.reset();
    } else {
      if (formStatus) {
        formStatus.textContent = "Something went wrong.";
      }
      alert("Something went wrong!");
    }
  } catch (error) {
    if (formStatus) {
      formStatus.textContent = "Network error. Try again.";
    }
    alert("Network error! Try again.");
  } finally {
    button.textContent = originalText;
    button.disabled = false;
  }
});

window.addEventListener("scroll", setActiveNav);
window.addEventListener("load", () => {
  setActiveNav();
  showSlide(0);
});
