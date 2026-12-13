(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const year = document.getElementById("year");
  const form = document.querySelector(".contact-form");
  const status = document.querySelector(".form-status");
  const sectionIds = ["work", "about", "contact"];

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  function setMenu(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setMenu(open);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = "Please fill in your name, email, and message.";
        form.reportValidity();
        return;
      }
      status.textContent = "Thanks — this demo doesn’t send email, but the form works.";
      form.reset();
    });
  }

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));

  function setCurrent(id) {
    links.forEach(function (link) {
      const match = link.getAttribute("href") === "#" + id;
      if (match) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }
})();
