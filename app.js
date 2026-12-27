(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const menu = document.getElementById("primary-menu");
  const menuButton = document.querySelector(".menu-button");
  const desktop = window.matchMedia("(min-width: 921px)");
  const supportsPopover =
    Boolean(menu) && typeof menu.showPopover === "function" && typeof menu.hidePopover === "function";

  const i18n = () => window.iChaosI18n;
  const t = (key, values) => {
    const api = i18n();
    return api && typeof api.t === "function" ? api.t(key, values) : key;
  };

  /* Header background on scroll ------------------------------------------ */
  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  /* Mobile navigation (Popover API with fallback) ------------------------- */
  const closeMenu = () => {
    if (!menu) return;
    if (supportsPopover) {
      try {
        if (menu.matches(":popover-open")) menu.hidePopover();
      } catch {
        /* Ignore engines that report popover support inconsistently. */
      }
    } else {
      menu.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
    }
  };

  const syncMenuExpanded = () => {
    if (!menuButton || !menu) return;
    let expanded = false;
    if (supportsPopover) {
      try {
        expanded = menu.matches(":popover-open");
      } catch {
        expanded = false;
      }
    } else {
      expanded = menu.classList.contains("is-open");
    }
    menuButton.setAttribute("aria-expanded", expanded ? "true" : "false");
  };

  if (menu && menuButton) {
    if (!supportsPopover) {
      root.classList.add("no-popover");
      menu.removeAttribute("popover");
      menuButton.removeAttribute("popovertarget");
      menuButton.removeAttribute("popovertargetaction");
      menuButton.addEventListener("click", () => {
        const open = menu.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      });
    } else {
      menu.addEventListener("toggle", syncMenuExpanded);
      menuButton.setAttribute("aria-expanded", "false");
    }

    menu.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) closeMenu();
    });
  }

  const syncLayout = (event) => {
    if (event.matches) closeMenu();
    if (menu) {
      if (event.matches) menu.removeAttribute("popover");
      else if (supportsPopover) menu.setAttribute("popover", "auto");
    }
    updateCurrentSection();
  };
  if (typeof desktop.addEventListener === "function") {
    desktop.addEventListener("change", syncLayout);
  } else if (typeof desktop.addListener === "function") {
    desktop.addListener(syncLayout);
  }

  /* Current section in the top navigation -------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => {
      try {
        return document.getElementById(decodeURIComponent(link.hash.slice(1)));
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  let sectionFrame = 0;
  function updateCurrentSection() {
    sectionFrame = 0;
    if (!sections.length) return;
    let currentId = null;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 150) currentId = section.id;
    }
    for (const link of navLinks) {
      if (currentId && link.hash.slice(1) === currentId) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  const requestSectionUpdate = () => {
    if (!sectionFrame) sectionFrame = window.requestAnimationFrame(updateCurrentSection);
  };
  syncLayout(desktop);

  /* Copy buttons (quarantine command) ------------------------------------ */
  const copyButtons = Array.from(document.querySelectorAll("[data-copy]"));
  const copyStatus = document.querySelector("[data-copy-status]");

  const resetCopyButton = (button) => {
    window.clearTimeout(button._copyTimer);
    button.dataset.copied = "false";
    const label = button.querySelector(".copy-label");
    if (label) label.textContent = t("download.copy");
    if (copyStatus) copyStatus.textContent = "";
  };

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      if (!button.dataset.copy) return;
      const target = document.querySelector(button.dataset.copy);
      const label = button.querySelector(".copy-label");
      if (!target) return;
      const text = target.textContent.trim();
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch {
          /* Fall back to selecting the text below. */
        }
      }
      if (!copied) {
        try {
          const range = document.createRange();
          range.selectNodeContents(target);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
          copied = Boolean(document.execCommand && document.execCommand("copy"));
        } catch {
          copied = false;
        }
      }
      if (!copied) return;

      window.clearTimeout(button._copyTimer);
      button.dataset.copied = "true";
      if (label) label.textContent = t("download.copied");
      if (copyStatus) copyStatus.textContent = t("download.copiedStatus");
      button._copyTimer = window.setTimeout(() => resetCopyButton(button), 2200);
    });
  });

  /* Latest release lookup (progressive enhancement) ---------------------- */
  const releaseLinks = Array.from(document.querySelectorAll("[data-release-link]"));
  const releaseLabels = Array.from(document.querySelectorAll("[data-release-label]"));
  let latestRelease = null;

  const renderRelease = () => {
    const label = latestRelease
      ? t("download.latestVersion", { version: latestRelease.version })
      : t("download.latestFallback");
    releaseLabels.forEach((element) => {
      element.textContent = label;
    });
    if (latestRelease && latestRelease.url) {
      releaseLinks.forEach((link) => link.setAttribute("href", latestRelease.url));
    }
  };

  document.addEventListener("ichaos:locale", () => {
    copyButtons.forEach((button) => {
      window.clearTimeout(button._copyTimer);
      button.dataset.copied = "false";
      const label = button.querySelector(".copy-label");
      if (label) label.textContent = t("download.copy");
    });
    if (copyStatus) copyStatus.textContent = "";
    renderRelease();
  });

  if (releaseLinks.length && typeof window.fetch === "function") {
    window
      .fetch("https://api.github.com/repos/YanxReal/iChaos/releases/latest", {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
      })
      .then((response) => (response.ok ? response.json() : null))
      .then((release) => {
        if (!release || !release.tag_name) return;
        const version = String(release.tag_name).replace(/^v/i, "");
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const asset =
          assets.find((item) => /\.dmg$/i.test(item.name || "")) ||
          assets.find((item) => /\.zip$/i.test(item.name || ""));
        const url = asset?.browser_download_url || release.html_url;
        if (!url) return;
        latestRelease = { version, url };
        renderRelease();
      })
      .catch(() => {
        /* Keep the static releases link. */
      });
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("scroll", requestSectionUpdate, { passive: true });
  window.addEventListener("resize", requestSectionUpdate);
  updateHeader();
  updateCurrentSection();
  renderRelease();
})();
