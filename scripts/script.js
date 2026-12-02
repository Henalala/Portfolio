const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Load saved theme (defaults to dark mode)
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  body.classList.add("light-mode");
  themeToggleBtn.textContent = "🌙";
} else {
  themeToggleBtn.textContent = "☀️";
}

// Toggle theme on click
themeToggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-mode");

  if (body.classList.contains("light-mode")) {
    localStorage.setItem("portfolio-theme", "light");
    themeToggleBtn.textContent = "🌙";
  } else {
    localStorage.setItem("portfolio-theme", "dark");
    themeToggleBtn.textContent = "☀️";
  }
});

// === SKILLS PAGE FILTERING ===
const filterBtns = document.querySelectorAll(".filter-btn");
const skillSections = document.querySelectorAll(".skill-section");

if (filterBtns.length > 0) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      // Show or hide sections
      skillSections.forEach((section) => {
        if (
          filterValue === "all" ||
          section.getAttribute("data-category") === filterValue
        ) {
          section.style.display = "block";
        } else {
          section.style.display = "none";
        }
      });
    });
  });
}
// === CONTACT PAGE FORM VALIDATION & EMAIL TRIGGER ===
const meetingForm = document.getElementById("meeting-form");
const clearBtn = document.getElementById("clear-btn");

if (meetingForm) {
  const nameInput = document.getElementById("visitor-name");
  const emailInput = document.getElementById("visitor-email");
  const platformInput = document.getElementById("meeting-platform");
  const messageInput = document.getElementById("meeting-message");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const platformError = document.getElementById("platform-error");
  const messageError = document.getElementById("message-error");
  const formStatus = document.getElementById("form-status");

  const recipientEmail = "henoktsegaye90@gmail.com";

  function clearValidation() {
    [nameInput, emailInput, platformInput, messageInput].forEach((el) => {
      el.classList.remove("invalid");
    });
    [nameError, emailError, platformError, messageError].forEach((el) => {
      el.textContent = "";
    });
    formStatus.textContent = "";
  }

  meetingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearValidation();

    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const platformVal = platformInput.value;
    const messageVal = messageInput.value.trim();

    if (nameVal.length < 2) {
      nameError.textContent =
        "Please enter your full name (at least 2 characters).";
      nameInput.classList.add("invalid");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      emailError.textContent = "Please enter a valid email address.";
      emailInput.classList.add("invalid");
      isValid = false;
    }

    if (!platformVal) {
      platformError.textContent = "Please choose an online meeting platform.";
      platformInput.classList.add("invalid");
      isValid = false;
    }

    if (messageVal.length < 10) {
      messageError.textContent =
        "Please write a short message (at least 10 characters).";
      messageInput.classList.add("invalid");
      isValid = false;
    }

    if (!isValid) {
      formStatus.textContent = "Please fix the highlighted fields above.";
      return;
    }

    const subject = encodeURIComponent(
      `Online Meeting Request (${platformVal}) from ${nameVal}`,
    );
    const body = encodeURIComponent(
      `Name: ${nameVal}\nEmail: ${emailVal}\nPreferred Platform: ${platformVal}\n\nMessage:\n${messageVal}`,
    );

    formStatus.textContent =
      "Validation passed! Opening your email app to send the meeting request...";
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      setTimeout(clearValidation, 0);
    });
  }
}
// === MOBILE NAVBAR DROPDOWN ===
const menuToggleBtn = document.getElementById("menu-toggle");
const navLinksMenu = document.getElementById("nav-links");

if (menuToggleBtn && navLinksMenu) {
  menuToggleBtn.addEventListener("click", () => {
    const isOpen = navLinksMenu.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuToggleBtn.textContent = isOpen ? "✕" : "☰";
  });

  // Close dropdown when a link is clicked
  navLinksMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinksMenu.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
      menuToggleBtn.textContent = "☰";
    });
  });
}
