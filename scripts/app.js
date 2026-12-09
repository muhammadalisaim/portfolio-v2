/* ==========================================================================
   MUHAMMAD ALI SAIM — EDITORIAL MONOGRAPH INTERACTION ENGINE
   Lightweight · Zero Canvas Loops · Full Light/Dark · Live PKT Clock · Modals
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* --------------------------------------------------------------------------
     1. THEME TOGGLE (MIDNIGHT PAPER DARK / LINEN PAPER LIGHT)
  -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.93" y1="4.93" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.07" y2="19.07"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.93" y1="19.07" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.07" y2="4.93"/></svg>`;
  const moonIcon = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("mas-theme", theme); } catch (_) {}
    if (themeBtn) {
      themeBtn.innerHTML = theme === "dark" ? sunIcon : moonIcon;
      themeBtn.title = theme === "dark" ? "Switch to light paper" : "Switch to midnight dark";
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0e1327" : "#ebece8");
  }

  let savedTheme = "dark";
  try {
    const stored = localStorage.getItem("mas-theme");
    if (stored === "light" || stored === "dark") savedTheme = stored;
  } catch (_) {}
  applyTheme(savedTheme);

  themeBtn?.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* --------------------------------------------------------------------------
     2. LIVE BAHAWALPUR (ASIA/KARACHI) LOCAL CLOCK & HERO GRAPH-PAPER SPOTLIGHT
  -------------------------------------------------------------------------- */
  const clockEl = document.getElementById("local-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      clockEl.textContent = fmt.format(new Date());
    } catch (_) {
      const now = new Date();
      clockEl.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    }
  }
  updateClock();
  setInterval(updateClock, 15000);

  const heroSection = document.getElementById("intro");
  const graphPaper = document.getElementById("hero-graph-paper");
  if (heroSection && graphPaper && !reducedMotion) {
    let rafPending = false;
    let mx = "72%";
    let my = "34%";
    heroSection.addEventListener(
      "pointermove",
      (e) => {
        const rect = heroSection.getBoundingClientRect();
        mx = `${((e.clientX - rect.left) / rect.width * 100).toFixed(1)}%`;
        my = `${((e.clientY - rect.top) / rect.height * 100).toFixed(1)}%`;
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(() => {
            rafPending = false;
            graphPaper.style.setProperty("--mx", mx);
            graphPaper.style.setProperty("--my", my);
          });
        }
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     3. MOBILE DRAWER
  -------------------------------------------------------------------------- */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
  }
  menuBtn?.addEventListener("click", () => setDrawer(drawer?.hidden));
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  /* --------------------------------------------------------------------------
     4. SCROLL PROGRESS HAIRLINE, ACTIVE NAV SPY & EXPERIENCE GOLD RAIL FILL
  -------------------------------------------------------------------------- */
  const progressBar = document.getElementById("scroll-progress-bar");
  const expWrap = document.getElementById("experience-timeline-wrap");
  const expRailFill = document.getElementById("exp-rail-fill");
  const navAnchors = Array.from(document.querySelectorAll(".header__nav a[href^='#']"));
  let scrollQueued = false;

  function onScrollFrame() {
    scrollQueued = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    if (expWrap && expRailFill) {
      const r = expWrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.72;
      const fill = Math.min(1, Math.max(0, (start - r.top) / Math.max(1, r.height)));
      expRailFill.style.transform = `scaleY(${fill.toFixed(4)})`;
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollQueued) {
        scrollQueued = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  const spySections = navAnchors.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (spySections.length) {
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navAnchors.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-28% 0px -60% 0px" }
    );
    spySections.forEach((sec) => spyObs.observe(sec));
  }

  /* --------------------------------------------------------------------------
     5. SELECTED WORK (8 PRODUCTION PROJECTS IN EDITORIAL MONOGRAPH ROWS)
  -------------------------------------------------------------------------- */
  const projectsGrid = document.getElementById("projects-grid");
  const workCountEl = document.getElementById("work-count");

  if (projectsGrid) {
    projectsGrid.innerHTML = DATA.projects
      .map((p, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const hasImage = p.id === "sentinelmesh";
        const keyMetrics = (p.highlights || []).slice(0, 2);
        return `
        <article class="work-row reveal" data-project-cat="${p.category}">
          <div class="work-row__copy">
            <div class="work-row__cat meta">${num} · ${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.period)}</div>
            <h3 class="work-row__title">
              <button type="button" data-open-project="${p.id}">${escapeHtml(p.title)}</button>
            </h3>
            <p class="work-row__summary">${escapeHtml(p.summary)}</p>

            <div class="key-numbers">
              <div class="key-numbers__label">Key numbers &amp; outcomes</div>
              <ul>
                ${keyMetrics.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
              </ul>
            </div>

            <div class="work-row__stack meta">${p.stack.join(" · ")}</div>

            <div class="work-row__links">
              <button type="button" class="sweep" data-open-project="${p.id}">Read architecture →</button>
              <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="sweep meta">GitHub ↗</a>
            </div>
          </div>

          <div class="poster-frame">
            ${
              hasImage
                ? `<img class="poster-frame__img" src="assets/sentinelmesh.jpg" alt="${escapeHtml(p.title)} Architecture Diagram" loading="lazy" decoding="async" />`
                : ""
            }
            <div class="spec-plate">
              <div class="spec-plate__top meta">
                <span>SPEC // ${num}</span>
                <span class="spec-plate__badge">${escapeHtml(p.subtitle)}</span>
              </div>
              <p class="spec-plate__arch">${escapeHtml(p.architecture)}</p>
              <div class="spec-plate__tags">
                ${p.stack.slice(0, 5).map((t) => `<span class="rect-chip">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  document.querySelectorAll("[data-project-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-project-filter");
      document.querySelectorAll("[data-project-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      let visibleCount = 0;
      document.querySelectorAll(".work-row").forEach((row) => {
        const show = cat === "all" || row.getAttribute("data-project-cat") === cat;
        row.hidden = !show;
        if (show) visibleCount++;
      });
      if (workCountEl) workCountEl.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"}`;
    });
  });

  /* --------------------------------------------------------------------------
     6. INTERACTIVE 4-STEP SENTINELMESH ARCHITECTURE DIAGRAM (DASHED VS SOLID)
  -------------------------------------------------------------------------- */
  const socStepsEl = document.getElementById("soc-agent-steps");
  const socStatusEl = document.getElementById("soc-terminal-status");
  const socLatencyEl = document.getElementById("soc-terminal-latency");
  const socBodyEl = document.getElementById("soc-terminal-body");
  const socAutoBtn = document.getElementById("soc-autoplay-btn");
  let socIdx = 0;
  let socTimer = null;

  function renderSocStage(idx) {
    socIdx = idx;
    const agent = DATA.socAgents[idx];
    if (!agent) return;

    socStepsEl?.querySelectorAll(".arch-step").forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (socStatusEl) socStatusEl.textContent = agent.status;
    if (socLatencyEl) socLatencyEl.textContent = `Latency: ${agent.latency}`;
    if (socBodyEl) {
      const lines = agent.log
        .split("\n")
        .map((line) => {
          const safe = escapeHtml(line)
            .replace(/^(\[[^\]]+\])/, `<span class="log-dim">$1</span>`)
            .replace(/(\[[A-Z-]+\])/, `<span class="log-gold">$1</span>`);
          return `<div>${safe}</div>`;
        })
        .join("");

      socBodyEl.innerHTML = `
        <div class="arch-console__summary">
          <strong>Stage ${escapeHtml(agent.step)} — ${escapeHtml(agent.name)}:</strong> ${escapeHtml(agent.summary)}
        </div>
        ${lines}
        <pre class="arch-console__json">${escapeHtml(agent.payload)}</pre>
      `;
    }
  }

  if (socStepsEl) {
    socStepsEl.innerHTML = DATA.socAgents
      .map((a, i) => {
        const isDashed = i === 1 || i === 2;
        const kindLabel = isDashed ? "AI Reasoning" : "Deterministic";
        return `
        <button type="button" class="arch-step ${isDashed ? "arch-step--dashed" : ""} ${i === 0 ? "is-active" : ""}" data-agent-idx="${i}" role="tab" aria-selected="${i === 0}">
          <span class="arch-step__top">
            <span>${escapeHtml(a.step)} · ${kindLabel}</span>
            <span>${escapeHtml(a.latency)}</span>
          </span>
          <span class="arch-step__name">${escapeHtml(a.name)}</span>
          <span class="arch-step__role">${escapeHtml(a.role)}</span>
        </button>`;
      })
      .join("");

    socStepsEl.querySelectorAll(".arch-step").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (socTimer) {
          clearInterval(socTimer);
          socTimer = null;
          if (socAutoBtn) socAutoBtn.textContent = "Simulate pipeline";
        }
        renderSocStage(Number(btn.getAttribute("data-agent-idx")));
      });
    });
    renderSocStage(0);
  }

  socAutoBtn?.addEventListener("click", () => {
    if (socTimer) {
      clearInterval(socTimer);
      socTimer = null;
      socAutoBtn.textContent = "Simulate pipeline";
      return;
    }
    socAutoBtn.textContent = "Pause simulation";
    socTimer = setInterval(() => {
      socIdx = (socIdx + 1) % DATA.socAgents.length;
      renderSocStage(socIdx);
    }, 2600);
  });

  /* --------------------------------------------------------------------------
     7. EXPERIENCE TIMELINE, CTF LEDGER, SKILLS & 20 CREDENTIALS VAULT
  -------------------------------------------------------------------------- */
  const expTimeline = document.getElementById("experience-timeline");
  if (expTimeline) {
    const items = [
      ...DATA.experience.map((e) => ({
        date: e.period,
        role: e.role,
        org: e.org,
        bullets: e.bullets
      })),
      {
        date: "5+ Years",
        role: "Owner & Head Coach — UC Official",
        org: "Competitive Esports Organization & Multi-Bracket Operations",
        bullets: [
          "Recruited, coached, and led competitive rosters across high-pressure tournaments, sharpening calm tactical decision-making that transfers directly to live CTF ranges and incident response."
        ]
      }
    ];

    expTimeline.innerHTML = items
      .map(
        (item) => `
        <li class="exp-item reveal">
          <div class="exp-item__date meta">${escapeHtml(item.date)}</div>
          <div>
            <h3 class="exp-item__role">${escapeHtml(item.role)}</h3>
            <div class="exp-item__org">${escapeHtml(item.org)}</div>
            <ul class="dash-list">
              ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>
        </li>`
      )
      .join("");
  }

  const ctfGrid = document.getElementById("ctf-grid");
  if (ctfGrid) {
    ctfGrid.innerHTML = DATA.ctfScoreboard
      .map(
        (c) => `
        <article class="ctf-row reveal">
          <div>
            <div class="ctf-row__rank meta">${escapeHtml(c.rank)}</div>
            <div class="meta" style="font-size:0.74rem">${escapeHtml(c.date)}</div>
          </div>
          <div>
            <h3 class="ctf-row__event">${escapeHtml(c.event)}</h3>
            <div class="ctf-row__org meta">${escapeHtml(c.org)} · ${escapeHtml(c.solved)}</div>
            <div class="ctf-bar"><div class="ctf-bar__fill" style="width:${c.percent}%"></div></div>
          </div>
          <div class="ctf-row__right">
            <span class="ctf-row__pts meta">${escapeHtml(c.points)}</span>
            ${
              c.certId
                ? `<button type="button" class="sweep meta" data-open-cert="${c.certId}">Inspect record ↗</button>`
                : `<span class="meta">Verified Clear</span>`
            }
          </div>
        </article>`
      )
      .join("");
  }

  const skillsGrid = document.getElementById("tools-groups");
  if (skillsGrid) {
    skillsGrid.innerHTML = DATA.skillGroups
      .map(
        (g) => `
        <div class="skill-cat reveal">
          <h3 class="skill-cat__title">${escapeHtml(g.title)}</h3>
          <div class="chip-wrap">
            ${g.tags.map((t) => `<span class="rect-chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function getCertPhotos(cert) {
    if (Array.isArray(cert.ceremonyPhotos) && cert.ceremonyPhotos.length) {
      return cert.ceremonyPhotos;
    }
    if (cert.ceremonyPhoto) {
      return [{ src: cert.ceremonyPhoto, label: "Award Ceremony Photo", caption: cert.ceremonyCaption || cert.title }];
    }
    return [];
  }

  const certsGrid = document.getElementById("certs-grid");
  if (certsGrid) {
    certsGrid.innerHTML = DATA.certificates
      .map((cert) => {
        const photos = getCertPhotos(cert);
        let thumbHtml = "";
        let thumbCls = cert.portrait ? "cert-thumb--portrait" : "";

        if (photos.length >= 2) {
          thumbCls = "cert-thumb--trio";
          thumbHtml = `
            <span class="cert-thumb__pane"><img src="${cert.image}" alt="${escapeHtml(cert.title)} — ${escapeHtml(cert.issuer)}" loading="lazy" decoding="async" /></span>
            <span class="cert-thumb__stack">
              <span class="cert-thumb__pane cert-thumb__pane--photo"><img src="${photos[0].src}" alt="${escapeHtml(photos[0].caption)}" loading="lazy" decoding="async" /></span>
              <span class="cert-thumb__pane cert-thumb__pane--photo"><img src="${photos[1].src}" alt="${escapeHtml(photos[1].caption)}" loading="lazy" decoding="async" /></span>
            </span>
            <span class="cert-thumb__tag">Cert + ${photos.length} Photos ↗</span>`;
        } else if (photos.length === 1) {
          thumbCls = "cert-thumb--pair";
          thumbHtml = `
            <span class="cert-thumb__pane"><img src="${cert.image}" alt="${escapeHtml(cert.title)} — ${escapeHtml(cert.issuer)}" loading="lazy" decoding="async" /></span>
            <span class="cert-thumb__pane cert-thumb__pane--photo"><img src="${photos[0].src}" alt="${escapeHtml(photos[0].caption)}" loading="lazy" decoding="async" /></span>
            <span class="cert-thumb__tag">Cert + Photo ↗</span>`;
        } else {
          thumbHtml = `
            <img src="${cert.image}" alt="${escapeHtml(cert.title)} — ${escapeHtml(cert.issuer)}" loading="lazy" decoding="async" />
            <span class="cert-thumb__tag">Inspect ↗</span>`;
        }

        return `
        <article class="cert-card reveal" data-cert-cat="${cert.category}">
          <button type="button" class="cert-thumb ${thumbCls}" data-open-cert="${cert.id}" aria-label="Inspect credential: ${escapeHtml(cert.title)}">
            ${thumbHtml}
          </button>
          <div class="cert-body">
            <div>
              <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
              <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
              <p class="cert-desc">${escapeHtml(cert.detail)}</p>
            </div>
            <div class="cert-foot">
              <span>${escapeHtml(cert.date)}</span>
              ${
                cert.verifyUrl
                  ? `<a class="sweep" style="color:var(--ink)" href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer">Verify ↗</a>`
                  : `<span style="color:var(--pyrite)">Official Record</span>`
              }
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  document.querySelectorAll("[data-cert-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-cert-filter");
      document.querySelectorAll("[data-cert-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.querySelectorAll(".cert-card").forEach((card) => {
        card.hidden = !(cat === "all" || card.getAttribute("data-cert-cat") === cat);
      });
    });
  });

  const gdevList = document.getElementById("gdev-badges-list");
  if (gdevList) {
    gdevList.innerHTML = DATA.googleDevBadges
      .map((b) => `<span class="rect-chip">${escapeHtml(b.name)} · <span class="meta" style="margin-left:4px;font-size:0.72rem">${escapeHtml(b.date)}</span></span>`)
      .join("");
  }

  const extraCreds = document.getElementById("extra-creds-list");
  if (extraCreds) {
    extraCreds.innerHTML = DATA.additionalCredentials.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  const contactSocials = document.getElementById("contact-socials");
  if (contactSocials) {
    contactSocials.innerHTML = DATA.platforms
      .map((p) => `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="sweep">${escapeHtml(p.name)}</a>`)
      .join("");
  }

  /* --------------------------------------------------------------------------
     8. MODALS: CREDENTIAL LIGHTBOX (SIDE-BY-SIDE PHOTO), CASE STUDY & ⌘K SEARCH
  -------------------------------------------------------------------------- */
  const certModal = document.getElementById("cert-modal");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certViewTabs = document.getElementById("cert-view-tabs");
  const certLightboxStage = document.getElementById("cert-lightbox-stage");
  const certModalMeta = document.getElementById("cert-modal-meta");
  const certModalVerify = document.getElementById("cert-modal-verify");
  const certModalRaw = document.getElementById("cert-modal-raw");
  let currentCertIdx = 0;

  function setCertModalView(mode) {
    const cert = DATA.certificates[currentCertIdx];
    if (!cert || !certLightboxStage) return;
    const photos = getCertPhotos(cert);
    const hasPhotos = photos.length > 0;
    const activeMode = hasPhotos ? mode : "cert";

    certLightboxStage.classList.toggle("is-split", activeMode === "all" && hasPhotos);
    certLightboxStage.classList.toggle("is-trio", activeMode === "all" && photos.length >= 2);

    if (activeMode === "all" && hasPhotos) {
      const photoImgs = photos
        .map(
          (ph, i) =>
            `<img src="${ph.src}" alt="${escapeHtml(ph.caption)}" class="${photos.length >= 2 && i === 1 ? "lightbox-wide" : ""}" />`
        )
        .join("");
      certLightboxStage.innerHTML = `<img id="cert-modal-img" src="${cert.image}" alt="${escapeHtml(cert.title)} Certificate" />${photoImgs}`;
      if (certModalRaw) {
        certModalRaw.href = cert.image;
        certModalRaw.textContent = "Full Image ↗";
      }
    } else if (activeMode.startsWith("photo-")) {
      const pIdx = Number(activeMode.split("-")[1]) || 0;
      const ph = photos[pIdx] || photos[0];
      certLightboxStage.innerHTML = `<img id="cert-modal-photo" src="${ph.src}" alt="${escapeHtml(ph.caption)}" />`;
      if (certModalRaw) {
        certModalRaw.href = ph.src;
        certModalRaw.textContent = "Full Photo ↗";
      }
    } else {
      certLightboxStage.innerHTML = `<img id="cert-modal-img" src="${cert.image}" alt="${escapeHtml(cert.title)} Certificate" />`;
      if (certModalRaw) {
        certModalRaw.href = cert.image;
        certModalRaw.textContent = "Full Image ↗";
      }
    }

    certViewTabs?.querySelectorAll("[data-cert-view]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cert-view") === activeMode);
    });
  }

  certViewTabs?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cert-view]");
    if (btn) setCertModalView(btn.getAttribute("data-cert-view"));
  });

  function openCertByIndex(idx) {
    if (!certModal) return;
    currentCertIdx = (idx + DATA.certificates.length) % DATA.certificates.length;
    const cert = DATA.certificates[currentCertIdx];
    const photos = getCertPhotos(cert);
    certModalTitle.textContent = cert.title;

    if (certViewTabs) {
      if (photos.length > 0) {
        const allLabel = photos.length >= 2 ? `All (${photos.length + 1})` : "Side-by-Side";
        certViewTabs.innerHTML = [
          `<button type="button" class="filter-chip is-active" data-cert-view="all">${allLabel}</button>`,
          `<button type="button" class="filter-chip" data-cert-view="cert">Official Certificate</button>`,
          ...photos.map(
            (ph, i) => `<button type="button" class="filter-chip" data-cert-view="photo-${i}">${escapeHtml(ph.label)}</button>`
          )
        ].join("");
        certViewTabs.hidden = false;
      } else {
        certViewTabs.hidden = true;
      }
    }

    setCertModalView(photos.length > 0 ? "all" : "cert");
    certModalMeta.textContent = `${cert.issuer} · ${cert.date} · ID: ${cert.credentialId}`;
    if (cert.verifyUrl) {
      certModalVerify.href = cert.verifyUrl;
      certModalVerify.hidden = false;
    } else {
      certModalVerify.hidden = true;
    }
    certModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  const projectModal = document.getElementById("project-modal");
  const projectModalTitle = document.getElementById("project-modal-title");
  const projectModalBody = document.getElementById("project-modal-body");
  const projectModalRepo = document.getElementById("project-modal-repo");

  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p || !projectModal) return;
    projectModalTitle.textContent = p.title;
    projectModalBody.innerHTML = `
      <div style="padding:22px;display:flex;flex-direction:column;gap:18px">
        <div>
          <div class="meta" style="color:var(--pyrite)">${escapeHtml(p.period)} · ${escapeHtml(p.categoryLabel)}</div>
          <h4 style="font-family:var(--font-serif);font-size:1.35rem;font-weight:400;margin-top:4px">${escapeHtml(p.subtitle)}</h4>
        </div>
        <p style="color:var(--muted)">${escapeHtml(p.summary)}</p>
        <div style="padding:14px 16px;border-radius:4px;background:var(--wash);border:1px solid var(--rule)">
          <div class="meta" style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--pyrite);margin-bottom:6px">System Architecture &amp; Controls</div>
          <p style="font-size:0.9rem">${escapeHtml(p.architecture)}</p>
        </div>
        <div>
          <div class="meta" style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px">Key Deliverables</div>
          <ul class="dash-list">${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
        </div>
        <div class="chip-wrap">${p.stack.map((t) => `<span class="rect-chip">${escapeHtml(t)}</span>`).join("")}</div>
      </div>`;
    projectModalRepo.href = p.repo;
    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  const cmdModal = document.getElementById("cmd-modal");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  let cmdMatches = [];
  let cmdActiveIdx = 0;

  const cmdItems = [
    { label: "Jump to Selected Work (8 Projects)", meta: "Section", run: () => document.querySelector("#work")?.scrollIntoView() },
    { label: "Jump to About & AI SOC Architecture", meta: "Section", run: () => document.querySelector("#about")?.scrollIntoView() },
    { label: "Jump to Experience", meta: "Section", run: () => document.querySelector("#experience")?.scrollIntoView() },
    { label: "Jump to CTF Operations", meta: "Section", run: () => document.querySelector("#ctf")?.scrollIntoView() },
    { label: "Jump to Skills", meta: "Section", run: () => document.querySelector("#skills")?.scrollIntoView() },
    { label: "Jump to Education & 20 Credentials", meta: "Section", run: () => document.querySelector("#credentials")?.scrollIntoView() },
    { label: "Jump to Contact", meta: "Section", run: () => document.querySelector("#contact")?.scrollIntoView() },
    { label: "Download Official CV (PDF)", meta: "Download", run: () => { const a = document.createElement("a"); a.href = "assets/Muhammad_Ali_Saim_CV.pdf"; a.download = "Muhammad_Ali_Saim_CV.pdf"; a.click(); } },
    { label: "Toggle Dark / Light Paper Theme", meta: "Theme", run: () => themeBtn?.click() },
    ...DATA.projects.map((p) => ({ label: `Project: ${p.title}`, meta: p.categoryLabel, run: () => openProjectModal(p.id) })),
    ...DATA.certificates.map((c, idx) => ({ label: `Credential: ${c.title}`, meta: c.issuer, run: () => openCertByIndex(idx) })),
    ...DATA.platforms.map((pl) => ({ label: `Open ${pl.name} (${pl.handle})`, meta: "External ↗", run: () => window.open(pl.url, "_blank", "noopener,noreferrer") }))
  ];

  function renderCmdList(query) {
    const q = (query || "").trim().toLowerCase();
    cmdMatches = cmdItems.filter((item) => !q || item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q)).slice(0, 14);
    cmdActiveIdx = 0;
    if (!cmdList) return;
    cmdList.innerHTML = cmdMatches.length
      ? cmdMatches
          .map(
            (item, i) => `
            <button type="button" class="cmd-item ${i === 0 ? "is-selected" : ""}" data-cmd-idx="${i}">
              <span>${escapeHtml(item.label)}</span>
              <span class="meta" style="font-size:0.72rem">${escapeHtml(item.meta)}</span>
            </button>`
          )
          .join("")
      : `<div class="meta" style="padding:18px;text-align:center">No matching records.</div>`;
  }

  function closeAllModals() {
    [certModal, projectModal, cmdModal].forEach((m) => { if (m) m.hidden = true; });
    document.body.style.overflow = "";
  }

  function openCmdPalette() {
    if (!cmdModal) return;
    closeAllModals();
    cmdModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (cmdInput) {
      cmdInput.value = "";
      renderCmdList("");
      setTimeout(() => cmdInput.focus(), 20);
    }
  }

  document.getElementById("cmd-trigger")?.addEventListener("click", openCmdPalette);
  cmdInput?.addEventListener("input", (e) => renderCmdList(e.target.value));
  cmdList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const item = cmdMatches[Number(btn.getAttribute("data-cmd-idx"))];
    closeAllModals();
    if (item) item.run();
  });

  document.getElementById("cert-prev-btn")?.addEventListener("click", () => openCertByIndex(currentCertIdx - 1));
  document.getElementById("cert-next-btn")?.addEventListener("click", () => openCertByIndex(currentCertIdx + 1));

  document.addEventListener("click", (e) => {
    const openCertEl = e.target.closest("[data-open-cert]");
    if (openCertEl) {
      const idx = DATA.certificates.findIndex((c) => c.id === openCertEl.getAttribute("data-open-cert"));
      if (idx >= 0) openCertByIndex(idx);
      return;
    }
    const openProjEl = e.target.closest("[data-open-project]");
    if (openProjEl) {
      openProjectModal(openProjEl.getAttribute("data-open-project"));
      return;
    }
    if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) {
      closeAllModals();
      return;
    }
    const copyEl = e.target.closest("[data-copy-value]");
    if (copyEl) {
      const val = copyEl.getAttribute("data-copy-value");
      const label = copyEl.getAttribute("data-copy-label") || "Value";
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(val).then(() => showToast(`${label} copied: ${val}`)).catch(() => showToast(val));
      } else {
        showToast(val);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal && !cmdModal.hidden) closeAllModals();
      else openCmdPalette();
      return;
    }
    if (e.key === "Escape") {
      closeAllModals();
      setDrawer(false);
      return;
    }
    if (certModal && !certModal.hidden) {
      if (e.key === "ArrowLeft") openCertByIndex(currentCertIdx - 1);
      if (e.key === "ArrowRight") openCertByIndex(currentCertIdx + 1);
    }
    if (cmdModal && !cmdModal.hidden && cmdMatches.length) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx + (e.key === "ArrowDown" ? 1 : -1) + cmdMatches.length) % cmdMatches.length;
        cmdList?.querySelectorAll(".cmd-item").forEach((el, i) => el.classList.toggle("is-selected", i === cmdActiveIdx));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = cmdMatches[cmdActiveIdx];
        closeAllModals();
        if (item) item.run();
      }
    }
  });

  /* --------------------------------------------------------------------------
     9. TOAST & ONCE-ONLY SCROLL REVEALS
  -------------------------------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revObs.observe(el));
  }
})();
