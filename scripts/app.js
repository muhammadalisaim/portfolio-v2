/* ==========================================================================
   MUHAMMAD ALI SAIM — CLASSIC ZERO-LAG PORTFOLIO ENGINE
   Zero WebGL · Zero Canvas · Zero Background RAF Loops · Native 120Hz Scroll
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* --------------------------------------------------------------------------
     1. THEME TOGGLE (DARK / LIGHT)
  -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("mas-portfolio-theme", theme);
    } catch (_) {}
    if (themeBtn) {
      const isLight = theme === "light";
      themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      themeBtn.setAttribute("title", isLight ? "Dark theme" : "Light theme");
      themeBtn.innerHTML = isLight
        ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
        : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
    }
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("mas-portfolio-theme") || "dark";
  } catch (_) {}
  applyTheme(savedTheme);

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    showToast(next === "light" ? "Light theme enabled" : "Dark theme enabled");
  });

  /* --------------------------------------------------------------------------
     2. TOAST, CLIPBOARD & MOBILE DRAWER
  -------------------------------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`${label} copied to clipboard`);
  }

  document.querySelectorAll("[data-copy-value]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.getAttribute("data-copy-value"), btn.getAttribute("data-copy-label") || "Value");
    });
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. HERO SPECIALTY TYPEWRITER & INTERACTIVE TERMINAL CARD
  -------------------------------------------------------------------------- */
  const typedEl = document.getElementById("typed-role");
  if (typedEl && DATA.profile.typedRoles.length) {
    if (prefersReducedMotion) {
      typedEl.textContent = DATA.profile.typedRoles[0];
    } else {
      let rIdx = 0;
      let cIdx = DATA.profile.typedRoles[0].length;
      let deleting = true;

      const tickType = () => {
        if (document.hidden) {
          setTimeout(tickType, 600);
          return;
        }
        const word = DATA.profile.typedRoles[rIdx];
        if (!deleting) {
          cIdx++;
          typedEl.textContent = word.slice(0, cIdx);
          if (cIdx === word.length) {
            deleting = true;
            setTimeout(tickType, 2400);
            return;
          }
          setTimeout(tickType, 42);
        } else {
          cIdx--;
          typedEl.textContent = word.slice(0, cIdx);
          if (cIdx === 0) {
            deleting = false;
            rIdx = (rIdx + 1) % DATA.profile.typedRoles.length;
            setTimeout(tickType, 260);
            return;
          }
          setTimeout(tickType, 22);
        }
      };
      setTimeout(tickType, 2200);
    }
  }

  const termOutput = document.getElementById("hero-term-output");
  const termCommands = {
    whoami: `<span class="t-cmd">$ whoami</span>
muhammad-ali-saim
<span class="t-key">studying:</span>  BS Cyber Security @ IUB (2023 – 2027)
<span class="t-key">intern:</span>    AI &amp; Technology Intern @ CAIPSD, IUB
<span class="t-key">based:</span>     Bahawalpur, Punjab, Pakistan
<span class="t-key">focus:</span>     AI SOC (LangGraph/Neo4j), EAR &amp; Zero-Trust
<span class="t-key">status:</span>    <span class="t-ok">OPEN TO SOC &amp; AI SECURITY ROLES</span>`,

    soc: `<span class="t-cmd">$ ./soc.sh --pipeline sentinelmesh</span>
<span class="t-key">[01] Triage:</span>       ChromaDB deduplication (99.7% noise cut)
<span class="t-key">[02] Threat Intel:</span> VirusTotal v3 + AbuseIPDB IOC enrichment
<span class="t-key">[03] Neo4j Graph:</span>  3-hop Tier-0 blast-radius traversal
<span class="t-key">[04] Remediation:</span>  Host quarantine &amp; WebSocket playbook
<span class="t-ok">✓ Autonomous Containment MTTR: 0.93s</span>`,

    ctf: `<span class="t-cmd">$ ./ctf.sh --profile HTB#1101018</span>
<span class="t-ok">4th / 80 Teams</span>    HTB Cybersecurity CTF (20/20 · 100%)
<span class="t-ok">5th / 105 Teams</span>   MCTX HTB Public CTF   (25/25 · 100%)
<span class="t-key">13th / 139 Teams</span>  HTB SecFest'26 CTF    (23/26 · 88%)
<span class="t-key">37 / 37 Flags</span>     Team I CAN Full Clear (34,900 PTS)
<span class="t-dim">+ CSCTF 2026 · EC-Council AD (1 CPE) · TUCTF26 · N0V4CTF</span>`,

    certs: `<span class="t-cmd">$ ./certs.sh --verified-count</span>
<span class="t-ok">20 Official Verified Credentials:</span>
- CCEP &amp; CNSF (Red Team Leaders Exams)
- AMD AI League (AMD ROCm &amp; Llama)
- CAIPSD Appreciation (AI Team Innovation)
- 10 CTFs · 5 Contests · 3 Honors/Workshops`,

    contact: `<span class="t-cmd">$ ./contact.sh</span>
<span class="t-key">email:</span>    saimmalik4728@gmail.com
<span class="t-key">whatsapp:</span> +92 328 7617476
<span class="t-key">linkedin:</span> /in/muhammad-ali-saim
<span class="t-key">github:</span>   @muhammadalisaim
<span class="t-key">htb:</span>      ctf.hackthebox.com/user/profile/1101018`
  };

  function runHeroCommand(key) {
    if (!termOutput || !termCommands[key]) return;
    termOutput.innerHTML = termCommands[key];
    document.querySelectorAll("[data-term-cmd]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-term-cmd") === key);
    });
  }

  document.querySelectorAll("[data-term-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => runHeroCommand(btn.getAttribute("data-term-cmd")));
  });
  runHeroCommand("whoami");

  /* --------------------------------------------------------------------------
     4. SCROLL PROGRESS BAR & LIGHTWEIGHT SCROLL-SPY
  -------------------------------------------------------------------------- */
  const progressBar = document.getElementById("scroll-progress-bar");
  const navAnchors = Array.from(document.querySelectorAll(".nav__links a[href^='#']"));
  let scrollQueued = false;

  window.addEventListener(
    "scroll",
    () => {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.min(1, Math.max(0, window.scrollY / max));
        if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      });
    },
    { passive: true }
  );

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
      { rootMargin: "-32% 0px -58% 0px" }
    );
    spySections.forEach((sec) => spyObs.observe(sec));
  }

  /* --------------------------------------------------------------------------
     5. SENTINELMESH 4-AGENT INTERACTIVE SOC DECK
  -------------------------------------------------------------------------- */
  const socStepsEl = document.getElementById("soc-agent-steps");
  const socTermStatus = document.getElementById("soc-terminal-status");
  const socTermLatency = document.getElementById("soc-terminal-latency");
  const socTermBody = document.getElementById("soc-terminal-body");
  const socAutoBtn = document.getElementById("soc-autoplay-btn");

  let socIdx = 0;
  let socTimer = null;

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderSocStage(idx) {
    socIdx = idx;
    const agent = DATA.socAgents[idx];
    if (!agent) return;

    socStepsEl?.querySelectorAll(".soc-step-btn").forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (socTermStatus) socTermStatus.textContent = agent.status;
    if (socTermLatency) socTermLatency.textContent = `Latency: ${agent.latency}`;
    if (socTermBody) {
      const lines = agent.log
        .split("\n")
        .map((line) => {
          const safe = escapeHtml(line)
            .replace(/^(\[[^\]]+\])/, `<span class="t-dim">$1</span>`)
            .replace(/(\[[A-Z-]+\])/, `<span class="t-cmd">$1</span>`);
          return `<div style="margin-bottom:3px">${safe}</div>`;
        })
        .join("");

      socTermBody.innerHTML = `
        <div style="margin-bottom:10px;color:#cbd5e1;font-family:var(--font-body);font-size:0.84rem">
          <strong style="color:#ffffff">Stage ${agent.step} — ${escapeHtml(agent.name)}:</strong> ${escapeHtml(agent.summary)}
        </div>
        ${lines}
        <pre class="soc-term__json">${escapeHtml(agent.payload)}</pre>
      `;
    }
  }

  if (socStepsEl) {
    socStepsEl.innerHTML = DATA.socAgents
      .map(
        (a, i) => `
        <button type="button" class="soc-step-btn ${i === 0 ? "is-active" : ""}" data-agent-idx="${i}" role="tab" aria-selected="${i === 0}">
          <span class="soc-step-btn__num">${a.step}</span>
          <span>
            <span class="soc-step-btn__title">${a.name}</span>
            <span class="soc-step-btn__sub">${a.role}</span>
          </span>
          <span class="mono" style="font-size:0.71rem;color:var(--muted2)">${a.latency}</span>
        </button>`
      )
      .join("");

    socStepsEl.querySelectorAll(".soc-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (socTimer) {
          clearInterval(socTimer);
          socTimer = null;
          if (socAutoBtn) socAutoBtn.textContent = "Simulate Pipeline";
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
      socAutoBtn.textContent = "Simulate Pipeline";
      return;
    }
    socAutoBtn.textContent = "Pause Simulation";
    socTimer = setInterval(() => {
      socIdx = (socIdx + 1) % DATA.socAgents.length;
      renderSocStage(socIdx);
    }, 2600);
  });

  /* --------------------------------------------------------------------------
     6. PROJECTS, CTF SCOREBOARD, TOOLS, 20 CERTIFICATES & TIMELINE
  -------------------------------------------------------------------------- */
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    projectsGrid.innerHTML = DATA.projects
      .map((p, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const badgeCls = p.category === "security" ? "badge--accent" : p.category === "ai" ? "badge--cyan" : "badge--teal";
        return `
        <article class="card proj-card reveal" data-project-cat="${p.category}">
          <div>
            <div class="proj-card__top">
              <span class="mono" style="font-size:0.72rem;color:var(--muted2)">${num} · ${p.period}</span>
              <span class="badge ${badgeCls}">${p.categoryLabel}</span>
            </div>
            <h3 class="proj-card__title">${p.title}</h3>
            <p class="proj-card__desc">${p.summary}</p>
            <div class="chips">
              ${p.stack.slice(0, 5).map((t) => `<span class="chip">${t}</span>`).join("")}
            </div>
          </div>
          <div class="proj-card__foot">
            <button type="button" class="text-link" data-open-project="${p.id}">Architecture Case Study →</button>
            <a class="mini-btn" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </article>`;
      })
      .join("");
  }

  document.querySelectorAll("[data-project-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.getAttribute("data-project-filter");
      document.querySelectorAll("[data-project-filter]").forEach((p) => p.classList.toggle("is-active", p === pill));
      document.querySelectorAll(".proj-card").forEach((el) => {
        el.hidden = !(cat === "all" || el.getAttribute("data-project-cat") === cat);
      });
    });
  });

  const ctfGrid = document.getElementById("ctf-grid");
  if (ctfGrid) {
    ctfGrid.innerHTML = DATA.ctfScoreboard
      .map((c) => {
        const badgeCls = c.pillStyle === "emerald" ? "badge--teal" : c.pillStyle === "cyan" ? "badge--cyan" : "badge--accent";
        return `
        <article class="card ctf-card reveal">
          <div class="ctf-card__top">
            <div>
              <h3 class="ctf-card__title">${c.event}</h3>
              <div class="ctf-card__org">${c.org}</div>
            </div>
            <span class="badge ${badgeCls}">${c.rank}</span>
          </div>
          <div>
            <div class="meter-labels">
              <span>${c.solved}</span>
              <span>${c.points}</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill" style="width:${c.percent}%"></div>
            </div>
          </div>
          <div class="ctf-card__foot">
            <span class="mono">${c.date}</span>
            ${
              c.certId
                ? `<button type="button" class="text-link" style="font-size:0.78rem" data-open-cert="${c.certId}">Inspect Certificate →</button>`
                : `<span class="mono" style="color:var(--teal)">100% Full Clear</span>`
            }
          </div>
        </article>`;
      })
      .join("");
  }

  const toolsGroups = document.getElementById("tools-groups");
  if (toolsGroups) {
    toolsGroups.innerHTML = DATA.skillGroups
      .map(
        (g, idx) => `
        <div>
          <div class="tools-group__label">0${idx + 1} // ${g.title} — ${g.sub}</div>
          <div class="tool-pills">
            ${g.tags.map((tag) => `<span class="tool-pill"><span class="tool-pill__dot"></span>${tag}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  const certsGrid = document.getElementById("certs-grid");
  if (certsGrid) {
    certsGrid.innerHTML = DATA.certificates
      .map(
        (cert) => `
        <article class="card cert-card reveal" data-cert-cat="${cert.category}">
          <button type="button" class="cert-thumb ${cert.portrait ? "cert-thumb--portrait" : ""} ${cert.ceremonyPhoto ? "cert-thumb--pair" : ""}" data-open-cert="${cert.id}" aria-label="Inspect certificate: ${cert.title}">
            ${
              cert.ceremonyPhoto
                ? `<span class="cert-thumb__pane"><img src="${cert.image}" alt="${cert.title} — ${cert.issuer}" loading="lazy" decoding="async" /></span>
                   <span class="cert-thumb__pane cert-thumb__pane--photo"><img src="${cert.ceremonyPhoto}" alt="${cert.ceremonyCaption || cert.title + " Ceremony Photo"}" loading="lazy" decoding="async" /></span>
                   <span class="cert-thumb__tag">Cert + Photo ↗</span>`
                : `<img src="${cert.image}" alt="${cert.title} — ${cert.issuer}" loading="lazy" decoding="async" />
                   <span class="cert-thumb__tag">Expand ↗</span>`
            }
          </button>
          <div class="cert-body">
            <div>
              <div class="cert-issuer">${cert.issuer}</div>
              <h3 class="cert-title">${cert.title}</h3>
              <p class="cert-desc">${cert.detail}</p>
            </div>
            <div class="cert-foot">
              <span>${cert.date}</span>
              ${
                cert.verifyUrl
                  ? `<a class="text-link" style="font-size:0.75rem" href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer">Verify ↗</a>`
                  : `<span style="color:var(--teal)">Official Record</span>`
              }
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  document.querySelectorAll("[data-cert-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.getAttribute("data-cert-filter");
      document.querySelectorAll("[data-cert-filter]").forEach((p) => p.classList.toggle("is-active", p === pill));
      document.querySelectorAll(".cert-card").forEach((card) => {
        card.hidden = !(cat === "all" || card.getAttribute("data-cert-cat") === cat);
      });
    });
  });

  const gdevList = document.getElementById("gdev-badges-list");
  if (gdevList) {
    gdevList.innerHTML = DATA.googleDevBadges
      .map(
        (b) => `
        <span class="tool-pill" style="padding:8px 13px;font-size:0.79rem">
          <span class="tool-pill__dot"></span>
          <span>${b.name}</span>
          <span class="mono" style="font-size:0.68rem;color:var(--muted2)">${b.date}</span>
        </span>`
      )
      .join("");
  }

  const extraCreds = document.getElementById("extra-creds-list");
  if (extraCreds) {
    extraCreds.innerHTML = DATA.additionalCredentials.map((item) => `<li>${item}</li>`).join("");
  }

  const expTimeline = document.getElementById("experience-timeline");
  if (expTimeline) {
    const timelineItems = [
      ...DATA.experience.map((e) => ({
        title: e.role,
        org: e.org,
        date: e.period,
        bullets: e.bullets
      })),
      {
        title: "BS Cyber Security",
        org: "The Islamia University of Bahawalpur (IUB) · Faculty of Computing",
        date: "2023 – 2027",
        bullets: [
          "Focused on network defense, threat intelligence, digital forensics, cryptography, and autonomous AI security systems."
        ]
      },
      {
        title: "Owner & Head Coach — UC Official",
        org: "Competitive Esports Organization & Tournament Operations",
        date: "5+ Years",
        bullets: [
          "Recruited, coached, and led competitive rosters while organizing multi-bracket tournaments, building calm tactical leadership under pressure."
        ]
      }
    ];

    expTimeline.innerHTML = timelineItems
      .map(
        (item) => `
        <article class="t-card">
          <div class="t-card__head">
            <h3 class="t-card__title">${item.title}</h3>
            <span class="t-card__date">${item.date}</span>
          </div>
          <div class="t-card__org">${item.org}</div>
          <ul class="clean-list">
            ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  const contactSocials = document.getElementById("contact-socials");
  if (contactSocials) {
    contactSocials.innerHTML = DATA.platforms
      .map(
        (p) => `
        <a class="social-pill" href="${p.url}" target="_blank" rel="noopener noreferrer" title="${p.name} — ${p.handle}">
          ${p.svg}
          <span>${p.name}</span>
        </a>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     7. MODALS: CERTIFICATE LIGHTBOX, PROJECT CASE STUDY & ⌘K SEARCH
  -------------------------------------------------------------------------- */
  const certModal = document.getElementById("cert-modal");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalImg = document.getElementById("cert-modal-img");
  const certModalPhoto = document.getElementById("cert-modal-photo");
  const certViewTabs = document.getElementById("cert-view-tabs");
  const certLightboxStage = document.getElementById("cert-lightbox-stage");
  const certModalMeta = document.getElementById("cert-modal-meta");
  const certModalVerify = document.getElementById("cert-modal-verify");
  const certModalRaw = document.getElementById("cert-modal-raw");
  let currentCertIdx = 0;

  function setCertModalView(mode) {
    const cert = DATA.certificates[currentCertIdx];
    if (!cert || !certModalImg || !certModalPhoto || !certLightboxStage) return;
    const hasPhoto = Boolean(cert.ceremonyPhoto);
    const activeMode = hasPhoto ? mode : "cert";

    certLightboxStage.classList.toggle("is-split", activeMode === "both");
    certModalImg.hidden = activeMode === "photo";
    certModalPhoto.hidden = !hasPhoto || activeMode === "cert";

    if (certModalRaw) {
      certModalRaw.href = activeMode === "photo" && hasPhoto ? cert.ceremonyPhoto : cert.image;
      certModalRaw.textContent = activeMode === "photo" && hasPhoto ? "Full Photo ↗" : "Full Image ↗";
    }
    certViewTabs?.querySelectorAll("[data-cert-view]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cert-view") === activeMode);
    });
  }

  certViewTabs?.querySelectorAll("[data-cert-view]").forEach((btn) => {
    btn.addEventListener("click", () => setCertModalView(btn.getAttribute("data-cert-view")));
  });

  function openCertByIndex(idx) {
    if (!certModal) return;
    currentCertIdx = (idx + DATA.certificates.length) % DATA.certificates.length;
    const cert = DATA.certificates[currentCertIdx];
    certModalTitle.textContent = cert.title;
    certModalImg.src = cert.image;
    certModalImg.alt = `${cert.title} Certificate`;
    if (certModalPhoto) {
      if (cert.ceremonyPhoto) {
        certModalPhoto.src = cert.ceremonyPhoto;
        certModalPhoto.alt = cert.ceremonyCaption || `${cert.title} — Award Ceremony Photo`;
      } else {
        certModalPhoto.hidden = true;
      }
    }
    if (certViewTabs) {
      certViewTabs.hidden = !cert.ceremonyPhoto;
    }
    setCertModalView(cert.ceremonyPhoto ? "both" : "cert");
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
      <div style="padding:20px 22px;display:flex;flex-direction:column;gap:16px">
        <div>
          <span class="mono" style="font-size:0.73rem;color:var(--accent2)">${p.period} · ${p.categoryLabel}</span>
          <h4 style="font-family:var(--font-display);font-size:1.15rem;margin-top:4px">${p.subtitle}</h4>
        </div>
        <p style="color:var(--muted)">${p.summary}</p>
        <div style="padding:14px 16px;border-radius:10px;background:var(--bg);border:1px solid var(--line)">
          <div class="mono" style="font-size:0.69rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--muted2);margin-bottom:6px">System Architecture &amp; Security Controls</div>
          <p style="font-size:0.88rem">${p.architecture}</p>
        </div>
        <div>
          <div class="mono" style="font-size:0.69rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--muted2);margin-bottom:8px">Key Deliverables</div>
          <ul class="clean-list">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
        </div>
        <div class="chips">${p.stack.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
      </div>
    `;
    projectModalRepo.href = p.repo;
    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  document.addEventListener("click", (e) => {
    const projBtn = e.target.closest("[data-open-project]");
    if (projBtn) {
      openProjectModal(projBtn.getAttribute("data-open-project"));
      return;
    }
    const certBtn = e.target.closest("[data-open-cert]");
    if (certBtn) {
      const idx = DATA.certificates.findIndex((c) => c.id === certBtn.getAttribute("data-open-cert"));
      if (idx !== -1) openCertByIndex(idx);
    }
  });

  document.getElementById("cert-prev-btn")?.addEventListener("click", () => openCertByIndex(currentCertIdx - 1));
  document.getElementById("cert-next-btn")?.addEventListener("click", () => openCertByIndex(currentCertIdx + 1));

  // Quick Command Palette
  const cmdModal = document.getElementById("cmd-modal");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  const cmdTrigger = document.getElementById("cmd-trigger");

  const actions = [
    { label: "Download Official Resume / CV (PDF)", cat: "Resume", run: () => window.open(DATA.profile.cvPath, "_blank") },
    { label: "Copy Email (saimmalik4728@gmail.com)", cat: "Contact", run: () => copyText(DATA.profile.email, "Email") },
    { label: "Toggle Dark / Light Theme", cat: "Theme", run: () => themeBtn?.click() },
    ...DATA.platforms.map((p) => ({ label: `Open ${p.name} (${p.handle})`, cat: "Profile", run: () => window.open(p.url, "_blank", "noopener") })),
    ...DATA.projects.map((p) => ({ label: `Project: ${p.title}`, cat: "Case Study", run: () => openProjectModal(p.id) })),
    ...DATA.certificates.map((c, idx) => ({ label: `Credential: ${c.title}`, cat: c.issuer, run: () => openCertByIndex(idx) }))
  ];

  let filteredActions = actions;
  let cmdSel = 0;

  function renderCmds() {
    if (!cmdList) return;
    if (!filteredActions.length) {
      cmdList.innerHTML = `<div style="padding:18px;text-align:center;color:var(--muted2);font-size:0.84rem">No matches found.</div>`;
      return;
    }
    cmdList.innerHTML = filteredActions
      .map(
        (item, idx) => `
        <button type="button" class="cmd-item ${idx === cmdSel ? "is-selected" : ""}" data-cmd-idx="${idx}">
          <span>${item.label}</span>
          <span class="mono" style="font-size:0.68rem;color:var(--muted2)">${item.cat}</span>
        </button>`
      )
      .join("");
  }

  function openCmdModal() {
    if (!cmdModal) return;
    cmdModal.hidden = false;
    document.body.style.overflow = "hidden";
    cmdInput.value = "";
    filteredActions = actions;
    cmdSel = 0;
    renderCmds();
    setTimeout(() => cmdInput.focus(), 20);
  }

  function closeAllModals() {
    [certModal, projectModal, cmdModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = "";
  }

  cmdTrigger?.addEventListener("click", openCmdModal);
  cmdInput?.addEventListener("input", () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredActions = actions.filter((a) => a.label.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q));
    cmdSel = 0;
    renderCmds();
  });
  cmdList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const item = filteredActions[Number(btn.getAttribute("data-cmd-idx"))];
    closeAllModals();
    item?.run();
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", closeAllModals));
  document.querySelectorAll(".modal-backdrop").forEach((b) =>
    b.addEventListener("click", (e) => {
      if (e.target === b) closeAllModals();
    })
  );

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal && !cmdModal.hidden) closeAllModals();
      else openCmdModal();
      return;
    }
    if (e.key === "Escape") {
      closeAllModals();
      return;
    }
    if (certModal && !certModal.hidden) {
      if (e.key === "ArrowLeft") openCertByIndex(currentCertIdx - 1);
      if (e.key === "ArrowRight") openCertByIndex(currentCertIdx + 1);
      return;
    }
    if (cmdModal && !cmdModal.hidden && filteredActions.length) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSel = (cmdSel + 1) % filteredActions.length;
        renderCmds();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSel = (cmdSel - 1 + filteredActions.length) % filteredActions.length;
        renderCmds();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = filteredActions[cmdSel];
        closeAllModals();
        chosen?.run();
      }
    }
  });

  /* --------------------------------------------------------------------------
     8. ONCE-ONLY SCROLL REVEAL (ZERO CONTINUOUS ANIMATION COST)
  -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && !prefersReducedMotion && "IntersectionObserver" in window) {
    const rObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 40px 0px" }
    );
    revealEls.forEach((el) => rObs.observe(el));

    document.querySelectorAll("a[href^='#']").forEach((a) => {
      a.addEventListener("click", () => {
        const target = document.querySelector(a.getAttribute("href"));
        if (target) target.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      });
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
