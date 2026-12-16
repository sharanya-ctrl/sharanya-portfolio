// 1. JS Feature: Light / Dark Theme Toggle (persists across pages)
document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    if (themeBtn) themeBtn.textContent = "Light Mode";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const isDark = document.body.classList.contains("dark-theme");
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
      themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  // 2. JS Feature: Live Date & Time in Footer
  const clockEl = document.getElementById("live-clock");
  if (clockEl) {
    const updateClock = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleString();
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // 3. JS Feature: Contact Form Validation
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      document.getElementById("name-error").textContent = "";
      document.getElementById("email-error").textContent = "";
      document.getElementById("msg-error").textContent = "";
      document.getElementById("form-success").textContent = "";

      if (name.length < 2) {
        document.getElementById("name-error").textContent = "Please enter your full name.";
        valid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent = "Please enter a valid email address.";
        valid = false;
      }

      if (message.length < 10) {
        document.getElementById("msg-error").textContent = "Message must be at least 10 characters.";
        valid = false;
      }

      if (valid) {
        document.getElementById("form-success").textContent = "Thank you! Your message has been sent successfully.";
        contactForm.reset();
      }
    });
  }
});

// jQuery Effects
$(document).ready(function () {
  // 1. jQuery Effect: Project Category Filter (fadeOut / fadeIn)
  $(".filter-btn").click(function () {
    const category = $(this).attr("data-filter");
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $(".project-card").fadeIn(300);
    } else {
      $(".project-card").hide();
      $(`.project-card[data-category='${category}']`).fadeIn(300);
    }
  });

  // 2. jQuery Effect: SlideToggle for Certificate & Achievement Details
  $(".toggle-cert").click(function () {
    $(this).next(".cert-details").slideToggle(250);
  });
});