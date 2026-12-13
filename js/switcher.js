(function () {
  const frame = document.getElementById("version-frame");
  const hint = document.getElementById("lab-hint");
  const buttons = document.querySelectorAll("[data-version]");

  const versions = {
    grok: {
      src: "grok-version/index.html",
      title: "Grok version portfolio",
      hint: "A finished example you can inspect anytime.",
    },
    mine: {
      src: "my-version/index.html",
      title: "My version portfolio",
      hint: "Your workspace. It starts empty on purpose.",
    },
  };

  function currentFromUrl() {
    const hash = window.location.hash.replace("#", "");
    if (hash === "mine" || hash === "grok") return hash;
    return localStorage.getItem("portfolio-version") || "grok";
  }

  function setVersion(version) {
    const config = versions[version] || versions.grok;
    const next = versions[version] ? version : "grok";

    frame.src = config.src;
    frame.title = config.title;
    hint.textContent = config.hint;
    document.body.dataset.version = next;
    localStorage.setItem("portfolio-version", next);
    history.replaceState(null, "", "#" + next);

    buttons.forEach(function (button) {
      const pressed = button.getAttribute("data-version") === next;
      button.setAttribute("aria-pressed", pressed ? "true" : "false");
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      setVersion(button.getAttribute("data-version"));
    });
  });

  window.addEventListener("hashchange", function () {
    setVersion(currentFromUrl());
  });

  setVersion(currentFromUrl());
})();
