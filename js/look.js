(function () {
  var root = document.documentElement;
  root.setAttribute("data-theme", "dark");

  var toggle = document.querySelector(".nav-toggle");
  var bar = document.querySelector(".topbar");
  if (toggle && bar) {
    toggle.addEventListener("click", function () {
      var open = bar.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var grid = document.getElementById("game-grid");
  if (!grid) return;

  var cat = "all";
  var tag = "all";
  var empty = document.getElementById("empty-note");

  function apply() {
    var shown = 0;
    grid.querySelectorAll(".game-card").forEach(function (card) {
      var okCat = cat === "all" || card.getAttribute("data-cat") === cat;
      var tags = (card.getAttribute("data-tags") || "").split(" ");
      var okTag = tag === "all" || tags.indexOf(tag) !== -1;
      var visible = okCat && okTag;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    if (empty) empty.hidden = shown !== 0;
  }

  function bind(selector, kind) {
    document.querySelectorAll(selector).forEach(function (button) {
      button.addEventListener("click", function () {
        document.querySelectorAll(selector).forEach(function (other) {
          other.setAttribute("aria-pressed", "false");
        });
        button.setAttribute("aria-pressed", "true");
        if (kind === "cat") cat = button.getAttribute("data-filter");
        else tag = button.getAttribute("data-tag");
        apply();
      });
    });
  }

  bind("[data-filter]", "cat");
  bind("[data-tag]", "tag");
})();
