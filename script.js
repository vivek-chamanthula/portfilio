/* script.js
   - typed titles (rotate)
   - theme toggle
   - tsparticles init
   - skill radial animation
   - contact form (EmailJS demo)
*/

document.addEventListener("DOMContentLoaded", function () {
  // year
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- tsparticles background ---------- */
  tsParticles.load("tsparticles", {
    fpsLimit: 60,
    particles: {
      number: { value: 45 },
      color: { value: ["#7c3aed", "#06b6d4", "#60a5fa"] },
      shape: { type: "circle" },
      opacity: { value: 0.14 },
      size: { value: { min: 1, max: 4 } },
      move: { enable: true, speed: 0.8, outMode: "bounce" },
      links: {
        enable: true,
        distance: 120,
        color: "#0ea5e9",
        opacity: 0.06,
        width: 1,
      },
    },
    interactivity: {
      detectsOn: "canvas",
      events: {
        onHover: { enable: true, mode: "repulse" },
        onClick: { enable: true, mode: "push" },
        resize: true,
      },
      modes: { repulse: { distance: 80 }, push: { quantity: 3 } },
    },
    detectRetina: true,
  });

  /* ---------- rotating / typing titles ---------- */
  const titles = [
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Full-Stack Developer",
  ];
  let tIndex = 0,
    charIndex = 0,
    typingForward = true,
    typingPaused = false;
  const typedEl = document.getElementById("typedTitle");
  const cursor = document.querySelector(".cursor");

  function typeTick() {
    if (typingPaused) {
      setTimeout(typeTick, 200);
      return;
    }
    const current = titles[tIndex];
    if (typingForward) {
      charIndex++;
      if (charIndex > current.length) {
        typingForward = false;
        setTimeout(typeTick, 900);
        return;
      }
    } else {
      charIndex--;
      if (charIndex === 0) {
        typingForward = true;
        tIndex = (tIndex + 1) % titles.length;
      }
    }
    typedEl.textContent = current.slice(0, charIndex);
    setTimeout(typeTick, typingForward ? 120 : 60);
  }
  typeTick();

  // rotateTitles button
  document
    .getElementById("rotateTitles")
    .addEventListener("click", function () {
      typingPaused = !typingPaused;
      this.classList.toggle("paused");
    });

  /* ---------- theme toggle ---------- */
  const toggleThemeBtn = document.getElementById("toggleTheme");
  toggleThemeBtn.addEventListener("click", function () {
    const icon = this.querySelector("i");
    document.body.classList.toggle("light-mode");
    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
    // adjust simple colors (if want persistent, use localStorage)
  });

  /* ---------- skill radial animation ---------- */
  function animateSkills() {
    document.querySelectorAll(".skill-card").forEach(function (card) {
      const p = parseInt(card.getAttribute("data-percent") || "60", 10);
      const svgPath = card.querySelector(".bar");
      const offset = 100 - p;
      if (svgPath) svgPath.style.strokeDashoffset = offset;
      const pct = card.querySelector(".pct");
      if (pct) pct.textContent = p + "%";
    });
  }
  animateSkills();

  /* ---------- mobile hamburger ---------- */
  const hamburger = document.getElementById("hamburger");
  hamburger &&
    hamburger.addEventListener("click", function () {
      document.querySelector(".main-nav").classList.toggle("open");
    });

  /* ---------- Contact form -> EmailJS demo ---------- */
  // Note: replace the placeholders below with your EmailJS user/service/template IDs
  (function () {
    if (window.emailjs) {
      // Initialize EmailJS if you want to use real emails. Replace 'your_user_id' with your EmailJS user ID
      try {
        emailjs.init("your_user_id");
      } catch (e) {
        /* ignore */
      }
    }
  })();

  const contactForm = document.getElementById("contactForm");
  contactForm &&
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();
      const status = document.getElementById("form-status");

      if (!name || !email || !message) {
        status.textContent = "Please fill required fields.";
        return;
      }

      // Demo: try send via EmailJS (replace service/template IDs)
      if (window.emailjs && emailjs.send) {
        status.textContent = "Sending...";
        emailjs
          .send("your_service_id", "your_template_id", {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message,
          })
          .then(
            function () {
              status.textContent =
                "Message sent — I will reply soon. (EmailJS)";
              contactForm.reset();
            },
            function (err) {
              console.error(err);
              status.textContent =
                "Failed to send via EmailJS. (Replace IDs or check network)";
            }
          );
      } else {
        // Fallback demo: no backend — show demo success
        status.textContent =
          "Message sent (demo mode). Replace EmailJS IDs to enable real email.";
        contactForm.reset();
      }
    });
});
