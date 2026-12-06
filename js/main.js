(() => {
  const root = document.documentElement;

  // 1. Theme switch (Light / Dark)
  const themeButtons = document.querySelectorAll(".theme-switch__btn");

  const getActiveTheme = () => {
    const saved = localStorage.getItem("vivi-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    themeButtons.forEach((btn) => {
      const active = btn.dataset.themeValue === theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  applyTheme(getActiveTheme());

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem("vivi-theme")) {
      applyTheme(e.matches ? "dark" : "light");
    }
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const next = btn.dataset.themeValue;
      if (!next || next === root.getAttribute("data-theme")) return;
      localStorage.setItem("vivi-theme", next);

      if (!document.startViewTransition || reducedMotion) {
        applyTheme(next);
        return;
      }

      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.classList.add("is-theming");
      const transition = document.startViewTransition(() => {
        applyTheme(next);
      });

      transition.ready
        .then(() => {
          const anim = document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 400,
              easing: "cubic-bezier(0.4, 0, 0.2, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
          anim.onfinish = () => root.classList.remove("is-theming");
        })
        .catch(() => root.classList.remove("is-theming"));
    });
  });

  // 2. Material 3 Expressive SVG clip-path shapes (plump lobes & rounded polygons)
  const shapeDefs = document.getElementById("shapeDefs");
  if (shapeDefs) {
    const plumpPath = (n, amp, power = 0.5, rot = 0) => {
      const pts = [];
      const steps = 180;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const lobe = Math.pow(0.5 + 0.5 * Math.cos(n * (a + rot)), power);
        const r = 0.5 * (1 - amp + amp * lobe);
        pts.push(`${(0.5 + r * Math.cos(a)).toFixed(4)},${(0.5 + r * Math.sin(a)).toFixed(4)}`);
      }
      return `M${pts.join("L")}Z`;
    };

    const roundPoly = (n, rot = -Math.PI / 2, k = 0.3) => {
      const v = [];
      for (let i = 0; i < n; i++) {
        const a = rot + (i * 2 * Math.PI) / n;
        v.push([0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)]);
      }
      const f = (p) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`;
      let d = "";
      for (let i = 0; i < n; i++) {
        const p = v[i], pr = v[(i + n - 1) % n], nx = v[(i + 1) % n];
        const a1 = [p[0] + (pr[0] - p[0]) * k, p[1] + (pr[1] - p[1]) * k];
        const a2 = [p[0] + (nx[0] - p[0]) * k, p[1] + (nx[1] - p[1]) * k];
        d += `${i ? "L" : "M"}${f(a1)}Q${f(p)} ${f(a2)}`;
      }
      return `${d}Z`;
    };

    [
      ["cookie", plumpPath(9, 0.13, 0.52)],
      ["flower", plumpPath(8, 0.2, 0.48)],
      ["clover", plumpPath(4, 0.24, 0.44, Math.PI / 4)],
      ["soft6", roundPoly(6, 0, 0.34)],
      ["sunny", plumpPath(12, 0.12, 0.55)],
      ["hex", roundPoly(6, -Math.PI / 2, 0.28)],
    ].forEach(([id, d]) => {
      shapeDefs.insertAdjacentHTML(
        "beforeend",
        `<clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${d}"/></clipPath>`
      );
    });
  }

  // 3. Scroll-reveal entrance animations
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
  // 4. Live GitHub stats (latest version tag, stars & total downloads)
  const starsEl = document.getElementById("gh-stars");
  const dlChip = document.getElementById("gh-downloads-chip");
  const dlCount = document.getElementById("gh-downloads");
  const dlVersion = document.getElementById("dl-version");
  const dlGms = document.getElementById("dl-gms");
  const dlFoss = document.getElementById("dl-foss");

  const fetchGitHubStats = async () => {
    const reqs = [
      fetch("https://api.github.com/repos/vivizzz007/vivi-music", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((repo) => {
          if (repo?.stargazers_count && starsEl) {
            starsEl.textContent = repo.stargazers_count.toLocaleString();
          }
        })
        .catch(() => {}),
      (async () => {
        try {
          const allReleases = [];
          for (let page = 1; page <= 10; page++) {
            const res = await fetch(
              `https://api.github.com/repos/vivizzz007/vivi-music/releases?per_page=100&page=${page}`,
              { cache: "no-store" }
            );
            if (!res.ok) break;
            const batch = await res.json();
            if (!Array.isArray(batch) || !batch.length) break;
            allReleases.push(...batch);
            if (batch.length < 100) break;
          }
          if (!allReleases.length) return;

          const latest = allReleases[0];
          if (dlVersion && latest?.tag_name) {
            dlVersion.textContent = latest.tag_name;
          }
          const assets = latest?.assets || [];
          const fossAsset = assets.find((a) => /foss/i.test(a.name) && a.name.endsWith(".apk"));
          const gmsAsset = assets.find((a) => !/foss/i.test(a.name) && a.name.endsWith(".apk"));
          if (dlGms && gmsAsset?.browser_download_url) dlGms.href = gmsAsset.browser_download_url;
          if (dlFoss && fossAsset?.browser_download_url) dlFoss.href = fossAsset.browser_download_url;

          const total = allReleases.reduce(
            (sum, rel) =>
              sum +
              (rel.assets || [])
                .filter((f) => f.name?.endsWith(".apk"))
                .reduce((a, f) => a + (f.download_count || 0), 0),
            0
          );
          if (total > 0 && dlChip && dlCount) {
            dlCount.textContent = total.toLocaleString();
            dlChip.hidden = false;
          }
        } catch {}
      })(),
    ];
    await Promise.all(reqs);
  };

  fetchGitHubStats();
  // 5. Smooth FAQ accordion open/close animation
  document.querySelectorAll(".faq-item").forEach((details) => {
    const summary = details.querySelector("summary");
    if (!summary) return;
    let anim = null;

    summary.addEventListener("click", (e) => {
      if (reducedMotion) return;
      e.preventDefault();
      if (anim) anim.cancel();

      const startHeight = details.offsetHeight;
      if (details.open) {
        const endHeight = summary.offsetHeight;
        anim = details.animate(
          { height: [`${startHeight}px`, `${endHeight}px`] },
          { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
        anim.onfinish = () => {
          details.open = false;
          details.style.height = "";
          anim = null;
        };
      } else {
        details.style.height = `${startHeight}px`;
        details.open = true;
        const endHeight = details.scrollHeight;
        anim = details.animate(
          { height: [`${startHeight}px`, `${endHeight}px`] },
          { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
        anim.onfinish = () => {
          details.style.height = "";
          anim = null;
        };
      }
    });
  });
  // 6. Subtle scroll-parallax on background expressive shapes
  const bgShapes = document.querySelectorAll(".bg-shape");
  if (bgShapes.length && !reducedMotion) {
    let ticking = false;
    const updateParallax = () => {
      const y = window.scrollY;
      bgShapes.forEach((el) => {
        const speed = Number(el.dataset.speed || 0);
        el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }
  // 7. Screenshots strip scroll buttons (one screenshot per click)
  const shotsStrip = document.getElementById("shots-strip");
  const getShotStep = () => {
    const first = shotsStrip?.querySelector(".shot-frame");
    if (!first) return 220;
    const gap = parseFloat(getComputedStyle(shotsStrip).columnGap || getComputedStyle(shotsStrip).gap || "16") || 16;
    return first.getBoundingClientRect().width + gap;
  };
  document.getElementById("shots-prev")?.addEventListener("click", () => {
    shotsStrip?.scrollBy({ left: -getShotStep(), behavior: reducedMotion ? "auto" : "smooth" });
  });
  document.getElementById("shots-next")?.addEventListener("click", () => {
    shotsStrip?.scrollBy({ left: getShotStep(), behavior: reducedMotion ? "auto" : "smooth" });
  });
  // 8. Download click confirmation (check_circle icon)
  [dlGms, dlFoss].forEach((card) => {
    card?.addEventListener("click", () => {
      const icon = card.querySelector(".build-variant__head .material-symbols-rounded");
      if (!icon) return;
      icon.textContent = "check_circle";
      setTimeout(() => {
        icon.textContent = "download";
      }, 2200);
    });
  });

  let wasOffline = !navigator.onLine;
  window.addEventListener("offline", () => {
    wasOffline = true;
  });

  // 9. M3 Expressive page-transition & reconnect loader with circular reveal (desktop only)
  const isMobile = window.matchMedia("(max-width: 640px)").matches;
  if (!reducedMotion && !isMobile) {
    const loader = document.createElement("div");
    loader.className = "m3e-loader";
    loader.setAttribute("aria-hidden", "true");
    loader.innerHTML = '<div class="m3e-loader__well"><div class="m3e-loader__shape"></div></div>';
    document.documentElement.appendChild(loader);

    const waitForLoad = () => {
      const pageLoad =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise((resolve) => {
              window.addEventListener("load", resolve, { once: true });
              setTimeout(resolve, 1500);
            });
      const fontsLoad = document.fonts ? document.fonts.ready : Promise.resolve();
      return Promise.all([pageLoad, fontsLoad]);
    };

    const runCircularReveal = () => {
      const well = loader.querySelector(".m3e-loader__well");
      const wellRect = (well || loader).getBoundingClientRect();
      const bodyRect = document.body.getBoundingClientRect();
      const cx = wellRect.left + wellRect.width / 2 - bodyRect.left;
      const cy = wellRect.top + wellRect.height / 2 - bodyRect.top;
      const endRadius = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight));
      loader.classList.remove("is-spinning");
      loader.style.zIndex = "-1";
      loader.classList.add("is-active");
      requestAnimationFrame(() => {
        root.classList.remove("is-entering");
        const anim = document.body.animate(
          {
            clipPath: [
              `circle(0px at ${cx}px ${cy}px)`,
              `circle(${endRadius}px at ${cx}px ${cy}px)`,
            ],
          },
          { duration: 360, easing: "cubic-bezier(0.2, 0, 0, 1)" }
        );
        anim.onfinish = () => {
          loader.style.transition = "none";
          loader.classList.remove("is-active");
          requestAnimationFrame(() => {
            loader.style.transition = "";
          });
        };
      });
    };

    if (sessionStorage.getItem("vivi-nav") === "1") {
      sessionStorage.removeItem("vivi-nav");
      loader.style.zIndex = "";
      loader.classList.add("is-active", "is-spinning");
      waitForLoad().then(runCircularReveal);
    } else {
      loader.style.zIndex = "";
      loader.classList.add("is-active", "is-spinning");
      Promise.all([waitForLoad(), new Promise((r) => setTimeout(r, 200))]).then(runCircularReveal);
    }

    window.addEventListener("online", async () => {
      if (!wasOffline) return;
      wasOffline = false;
      loader.style.zIndex = "";
      loader.classList.add("is-active", "is-spinning");
      await Promise.all([
        fetchGitHubStats(),
        new Promise((r) => setTimeout(r, 200)),
      ]);
      runCircularReveal();
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link || link.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = link.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) return;
      const currentPage = location.pathname.split("/").pop() || "index.html";
      if (href.includes(".html") && href.split("#")[0] !== currentPage) {
        e.preventDefault();
        sessionStorage.setItem("vivi-nav", "1");
        loader.style.zIndex = "";
        loader.classList.add("is-active", "is-spinning");
        setTimeout(() => {
          window.location.href = href;
        }, 160);
      }
    });
  } else {
    root.classList.remove("is-entering");
    window.addEventListener("online", () => {
      if (!wasOffline) return;
      wasOffline = false;
      fetchGitHubStats();
    });
  }
})();
