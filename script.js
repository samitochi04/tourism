document.addEventListener("DOMContentLoaded", () => {
  /* ── Navbar scroll effect ────────────────────────── */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });

  /* ── Active nav link on scroll ───────────────────── */
  const sections = document.querySelectorAll("section, footer");
  const navLinks = document.querySelectorAll(".nav-links a");

  const updateActiveLink = () => {
    let current = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  };
  window.addEventListener("scroll", updateActiveLink);

  /* ── Mobile nav ──────────────────────────────────── */
  const hamburger = document.getElementById("hamburgerBtn");
  const mobileNav = document.getElementById("mobileNav");
  const mobileNavClose = document.getElementById("mobileNavClose");

  hamburger.addEventListener("click", () => mobileNav.classList.add("open"));
  mobileNavClose.addEventListener("click", () =>
    mobileNav.classList.remove("open"),
  );
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileNav.classList.remove("open"));
  });

  /* ── Hero image carousel ─────────────────────────── */
  const slides = [
    {
      main: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerCQKxjaTODxBHbO3K1OU9u_U1EG9qVhxCoeWBqlCb3SX94_F3xxIHZqTO8Q_cWD7qubamLjkLgBcIrgcAyJTN3Tep2MedS_eurI-eZBN7rVH6Y4wMLgTHCltpwCqC0mj9XWDL1=w270-h312-n-k-no",
      alt: "Ghana nature",
    },
    {
      main: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweq13zkj90j1mzl-45qrKfOMTim-xatD6CtwJi8SO85PkDqnC_u-Dlln_X69n0K2lJAl46d2ofWvT6UkItccPcfH7XnwoVPWgZHBzSvKRnV6vM2G-z7anH4cjTy5nfNfrRfrcMhWpw=s1360-w1360-h1020-rw",
      alt: "Ghana roads",
    },
    {
      main: "https://labadibeachhotelgh.com/wp-content/uploads/front-v.jpg",
      alt: "Ghana mountains",
    },
  ];

  let currentSlide = 0;
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.querySelectorAll(".thumb-row .thumb");
  const prevArrow = document.getElementById("prevArrow");
  const nextArrow = document.getElementById("nextArrow");

  const goToSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    mainImage.src = slides[currentSlide].main;
    mainImage.alt = slides[currentSlide].alt;
    thumbs.forEach((t, i) => t.classList.toggle("active", i === currentSlide));
  };

  prevArrow.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextArrow.addEventListener("click", () => goToSlide(currentSlide + 1));
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () =>
      goToSlide(Number(thumb.dataset.index)),
    );
  });

  // Auto-advance every 5 seconds
  let autoPlay = setInterval(() => goToSlide(currentSlide + 1), 5000);

  // Pause on hover
  const heroRight = document.querySelector(".hero-right");
  heroRight.addEventListener("mouseenter", () => clearInterval(autoPlay));
  heroRight.addEventListener("mouseleave", () => {
    autoPlay = setInterval(() => goToSlide(currentSlide + 1), 5000);
  });

  /* ── Smooth scroll for all anchor links ──────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ── Scroll-reveal animation ─────────────────────── */
  const revealElements = document.querySelectorAll(".dest-card, .country-card");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  revealElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    revealObserver.observe(el);
  });
});
