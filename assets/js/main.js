(function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const pathname = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === pathname || (pathname === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  const reveals = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index * 45, 220)}ms`;
    observer.observe(el);
  });

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const form = document.querySelector("[data-demo-form]");
  if (form) {
    const status = form.querySelector(".form-status");
    const params = new URLSearchParams(window.location.search);
    const intentField = form.querySelector("#intent");
    const intent = params.get("intent");
    if (intent && intentField) {
      intentField.value = intent;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!status) return;
      const data = new FormData(form);
      const name = data.get("fullName") || "there";
      status.textContent = `Thanks ${name}. Message captured in demo mode. Connect this form to your CRM endpoint for production.`;
      form.reset();
      if (intentField && intent) {
        intentField.value = intent;
      }
    });
  }
})();
