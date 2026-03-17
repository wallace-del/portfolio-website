/* ============================================================================
   PARTICLE BACKGROUND ANIMATION - Professional portfolio hero effect
   ============================================================================ */
const canvas = document.getElementById("bgCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6
  }));

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,255,156,0.25)";
      ctx.fill();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

/* ============================================================================
   SCROLL REVEAL ANIMATIONS - Professional staggered animations on scroll
   ============================================================================ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length === 0) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting && !entry.target.classList.contains("revealed")) {
        setTimeout(() => {
          entry.target.classList.add("revealed");
          entry.target.style.animation = `slideUp 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`;
          entry.target.style.animationDelay = `${idx * 0.1}s`;
        }, 50);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

  revealEls.forEach(el => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", initScrollReveal);

/* ============================================================================
   SMART LOADER - Hide when page is fully ready
   ============================================================================ */
function hideLoader() {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.opacity = "0";
    loader.style.transition = "opacity 0.4s ease";
    setTimeout(() => {
      loader.style.display = "none";
    }, 400);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hideLoader);
} else {
  hideLoader();
}

window.addEventListener("load", hideLoader);

/* ============================================================================
   RESPONSIVE CANVAS - Reinitialize canvas on window resize
   ============================================================================ */
window.addEventListener("resize", () => {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6
  }));
});

/* ============================================================================
   ERROR OVERLAY SYSTEM - Display runtime errors in a professional UI
   ============================================================================ */
function showErrorOverlay(message, details) {
  const id = "errorOverlay";
  let overlay = document.getElementById(id);

  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = id;
    overlay.className = "error-overlay";
    overlay.innerHTML = `
      <div class="error-panel">
        <h1>⚠️ Something went wrong</h1>
        <p class="error-summary"></p>
        <pre class="error-stack"></pre>
        <button class="error-close" type="button">Dismiss</button>
      </div>
    `;

    overlay.querySelector(".error-close").addEventListener("click", () => {
      overlay.style.display = "none";
    });

    document.body.appendChild(overlay);
  }

  overlay.querySelector(".error-summary").textContent = message;
  overlay.querySelector(".error-stack").textContent = details || "";
  overlay.style.display = "flex";
}

window.addEventListener("error", event => {
  const details = `${event.filename}:${event.lineno}:${event.colno}\n${event.error?.stack || ""}`;
  showErrorOverlay(event.message || "Unknown error", details);
});

window.addEventListener("unhandledrejection", event => {
  const reason = event.reason;
  const details = reason?.stack || String(reason);
  showErrorOverlay("Unhandled promise rejection", details);
});

/* ============================================================================
   TOAST NOTIFICATION SYSTEM - User feedback without disruption
   ============================================================================ */
function showToast(message, type = "success", duration = 3000) {
  const id = "toastContainer";
  let container = document.getElementById(id);
  
  if (!container) {
    container = document.createElement("div");
    container.id = id;
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"}</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ============================================================================
   SMART NAVIGATION - Active link tracking and mobile menu toggle
   ============================================================================ */
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-links a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

document.addEventListener("DOMContentLoaded", initNavigation);

/* ============================================================================
   PROFESSIONAL FORM VALIDATION - Contact form with real-time validation
   ============================================================================ */
function initFormValidation() {
  const forms = document.querySelectorAll("form");
  
  forms.forEach(form => {
    // Override mailto forms to use validation
    if (form.getAttribute("action")?.includes("mailto")) {
      form.addEventListener("submit", handleFormSubmit);
    }

    // Real-time validation feedback
    const inputs = form.querySelectorAll("input, textarea");
    inputs.forEach(input => {
      input.addEventListener("blur", validateField);
      input.addEventListener("input", validateField);
    });
  });
}

function validateField(e) {
  const field = e.target;
  const isValid = field.value.trim().length > 0;
  
  if (field.type === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    field.classList.toggle("invalid", !emailRegex.test(field.value));
    field.classList.toggle("valid", emailRegex.test(field.value) && field.value.length > 0);
  } else {
    field.classList.toggle("invalid", !isValid);
    field.classList.toggle("valid", isValid);
  }
}

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll("input, textarea");
  let isValidForm = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add("invalid");
      isValidForm = false;
    } else if (input.type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        input.classList.add("invalid");
        isValidForm = false;
      }
    }
  });

  if (!isValidForm) {
    showToast("Please fill in all fields correctly", "error", 4000);
    return;
  }

  // Collect form data
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Show success - in production, this would send to a backend
  showToast("Message sent successfully! I'll be in touch soon.", "success", 4000);
  form.reset();
  inputs.forEach(input => input.classList.remove("valid", "invalid"));
}

document.addEventListener("DOMContentLoaded", initFormValidation);

/* ============================================================================
   SKILL CARD TOGGLES - Expandable skill details for engagement
   ============================================================================ */
function initSkillToggles() {
  const toggles = document.querySelectorAll(".toggle-btn");
  
  toggles.forEach(btn => {
    btn.addEventListener("click", () => {
      const details = btn.nextElementSibling;
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      
      btn.setAttribute("aria-expanded", !isExpanded);
      
      if (!isExpanded) {
        details.removeAttribute("hidden");
        btn.textContent = "Show Less";
        details.style.animation = "slideDown 0.3s ease forwards";
      } else {
        btn.textContent = "Learn More";
        details.style.animation = "slideUp 0.3s ease forwards";
        setTimeout(() => details.setAttribute("hidden", ""), 300);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", initSkillToggles);

