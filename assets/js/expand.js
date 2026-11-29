// Expandable entries (Experience projects, Research publications).
// Markup: .expandable holds one or more [data-expand] toggles (thumbnail, text link), an .expand-panel and an .expand-collapse button.
// The class name "is-open" must stay in this file: purgecss keeps CSS rules only for class names it finds in the built HTML/JS.
(function () {
  function setOpen(entry, open) {
    entry.classList.toggle("is-open", open);
    entry.querySelectorAll("[data-expand]").forEach(function (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
    });
    entry.querySelectorAll(".expand-link-label").forEach(function (label) {
      label.textContent = open ? label.dataset.open : label.dataset.closed;
    });
  }
  document.querySelectorAll(".expandable").forEach(function (entry) {
    // Papers: the panel opened last moves right under the buttons (Summary, Abstract, Bib), so it is never pushed out of view.
    var links = entry.querySelector(".links");
    function bringUp(panel) {
      if (links && panel) links.after(panel);
    }
    entry.querySelectorAll("[data-expand]").forEach(function (toggle) {
      toggle.addEventListener("click", function () {
        var open = !entry.classList.contains("is-open");
        if (open) bringUp(entry.querySelector(".expand-panel"));
        setOpen(entry, open);
      });
    });
    var panelLinks = entry.querySelectorAll(".links a.abstract, .links a.bibtex");
    function panelFor(link) {
      return entry.querySelector(link.classList.contains("bibtex") ? ".bibtex.hidden" : ".abstract.hidden");
    }
    panelLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        bringUp(panelFor(link));
        // The theme toggles the panel in its own handler; mark each button open/closed after it has run.
        setTimeout(function () {
          panelLinks.forEach(function (l) {
            var isOpen = panelFor(l).classList.contains("open");
            l.classList.toggle("is-open", isOpen);
            l.setAttribute("aria-expanded", String(isOpen));
          });
        });
      });
    });
    // "Hide details" at the bottom of an open panel: collapse and bring the entry back into view.
    entry.querySelectorAll(".expand-collapse").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setOpen(entry, false);
        entry.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    });
  });
  // A link such as /research/#yang2026alliances opens that entry's panel on arrival.
  if (location.hash) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.classList.contains("expandable")) {
      setOpen(target, true);
      target.scrollIntoView({ block: "start" });
    }
  }
})();
