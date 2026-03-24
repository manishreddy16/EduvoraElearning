document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initAuthUI();
  initFormValidations();
  initCourseInteractions();
});

function initNavbar() {
  const hamburger = document.getElementById("hamburger");
  const navbar = document.getElementById("navbar");

  if (hamburger && navbar) {
    hamburger.addEventListener("click", () => {
      navbar.classList.toggle("active");
      const icon = hamburger.querySelector("i");
      if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }
}

function initAuthUI() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const authButtons = document.getElementById("authButtons");
  const userProfile = document.getElementById("userProfile");
  const userNameDisplay = document.getElementById("userNameDisplay");
  const logoutBtn = document.getElementById("logoutBtn");

  const heroGuestActions = document.getElementById("heroGuestActions");
  const heroUserActions = document.getElementById("heroUserActions");

  if (currentUser) {
    if (authButtons) authButtons.style.display = "none";
    if (userProfile) {
      userProfile.style.display = "flex";
      if (userNameDisplay)
        userNameDisplay.textContent = `Hi, ${currentUser.name.split(" ")[0]}`;
    }

    if (heroGuestActions) heroGuestActions.style.display = "none";
    if (heroUserActions) heroUserActions.style.display = "flex";
  } else {
    if (authButtons) authButtons.style.display = "flex";
    if (userProfile) userProfile.style.display = "none";

    if (heroGuestActions) heroGuestActions.style.display = "flex";
    if (heroUserActions) heroUserActions.style.display = "none";
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
    });
  }
}

function isLoggedIn() {
  return localStorage.getItem("currentUser") !== null;
}

function initFormValidations() {
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const password = document.getElementById("regPassword").value;
      const confirmPassword =
        document.getElementById("regConfirmPassword").value;
      const errorDiv = document.getElementById("regError");

      errorDiv.style.display = "none";

      if (!name || !email || !password || !confirmPassword) {
        showError(errorDiv, "All fields are required.");
        return;
      }

      if (password.length < 6) {
        showError(errorDiv, "Password must be at least 6 characters long.");
        return;
      }

      if (password !== confirmPassword) {
        showError(errorDiv, "Passwords do not match.");
        return;
      }

      // Check if user already exists
      const users = JSON.parse(localStorage.getItem("users")) || {};
      if (users[email]) {
        showError(errorDiv, "Email is already registered.");
        return;
      }

      // Save user
      users[email] = { name, email, password };
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registration successful! Please log in.");
      window.location.href = "login.html";
    });
  }
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const errorDiv = document.getElementById("loginError");

      errorDiv.style.display = "none";

      const users = JSON.parse(localStorage.getItem("users")) || {};
      const user = users[email];

      if (!user || user.password !== password) {
        showError(errorDiv, "Invalid email or password.");
        return;
      }

      // Set logged in session
      localStorage.setItem(
        "currentUser",
        JSON.stringify({ name: user.name, email: user.email }),
      );
      window.location.href = "index.html";
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
      }

      alert("Thank you for reaching out! We will get back to you soon.");
      contactForm.reset();
    });
  }
}

function showError(element, message) {
  element.textContent = message;
  element.style.display = "block";
}
function initCourseInteractions() {
  const enrollButtons = document.querySelectorAll(".enroll-btn");

  enrollButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const courseTitle = e.target.getAttribute("data-course");

      if (isLoggedIn()) {
        // Change button state
        e.target.textContent = "Enrolled";
        e.target.classList.remove("btn-primary");
        e.target.classList.add("btn-success");
        e.target.style.backgroundColor = "var(--success)";
        e.target.style.color = "white";
        e.target.disabled = true;
        alert(`You have successfully enrolled in: ${courseTitle}`);
      } else {
        // Redirect to register
        alert("Please register or login to enroll in courses.");
        window.location.href = "register.html";
      }
    });
  });
}
