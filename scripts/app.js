/* ==========================================================================
   MUHAMMAD ALI SAIM — HIGH-KINETIC & RESPONSIVE MOTION ENGINE
   WebGL Cyber-Aurora · Orbital 3D Threat-Globe · Comet Ribbon Trail
   3D Char-Flip · Scroll-Velocity Liquid Physics · Auto-SOC · Skill Telemetry
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  /* --------------------------------------------------------------------------
     0. CINEMATIC TACTICAL BOOT PRELOADER
  -------------------------------------------------------------------------- */
  const bootLoader = document.getElementById("boot-loader");
  const bootPct = document.getElementById("boot-pct");

  if (bootLoader) {
    if (prefersReducedMotion) {
      bootLoader.classList.add("is-done");
    } else {
      const start = performance.now();
      const dur = 960;
      const stepBoot = (now) => {
        const p = Math.min(1, (now - start) / dur);
        if (bootPct) bootPct.textContent = `${Math.round(p * 100)}%`;
        if (p < 1) requestAnimationFrame(stepBoot);
        else bootLoader.classList.add("is-done");
      };
      requestAnimationFrame(stepBoot);
      setTimeout(() => bootLoader.classList.add("is-done"), 1250);
    }
  }

  /* --------------------------------------------------------------------------
     1. THEME ENGINE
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
      themeBtn.setAttribute("title", isLight ? "Switch to Midnight Dark" : "Switch to Executive Light");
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
    showToast(next === "light" ? "Switched to Executive Light Mode" : "Switched to Midnight Dark Mode");
  });

  /* --------------------------------------------------------------------------
     2A. HIGH-VIBRANCY GPU WebGL CYBER-AURORA & 3D HORIZON SHADER
  -------------------------------------------------------------------------- */
  let ptrX = window.innerWidth * 0.5;
  let ptrY = window.innerHeight * 0.35;
  let lastScrollY = window.scrollY;
  let scrollVel = 0;

  const webglCanvas = document.getElementById("webgl-canvas");
  if (webglCanvas && !prefersReducedMotion) {
    const gl = webglCanvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "high-performance" });
    if (gl) {
      const vsSource = `
        attribute vec2 a_pos;
        void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
      `;
      const fsSource = `
        precision mediump float;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_scroll;
        uniform float u_light;

        void main() {
          vec2 uv = gl_FragCoord.xy / u_res.xy;
          vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
          vec2 m = (u_mouse - 0.5 * u_res.xy) / min(u_res.x, u_res.y);

          float t = u_time * 0.58;
          float sc = u_scroll * 0.00055;

          // Rich Flowing Domain-Warped Aurora Plasma Waves
          vec2 q = p;
          q.x += 0.34 * sin(p.y * 2.7 + t + sc);
          q.y += 0.28 * cos(p.x * 2.4 - t * 0.9 - sc);

          float w1 = sin(q.x * 3.3 + q.y * 2.5 + t * 1.3);
          float w2 = cos(q.x * 2.5 - q.y * 3.6 - t * 1.05);
          float plasma = smoothstep(-0.4, 0.85, w1 * w2);

          float crimsonSilk = exp(-abs(q.y + 0.2 * sin(q.x * 2.9 + t) - m.y * 0.2) * 2.65);
          float skySilk = exp(-abs(q.y - 0.26 * cos(q.x * 2.3 - t * 0.95) + 0.14) * 3.0);
          float violetSilk = exp(-abs(q.x * 0.7 + q.y + 0.22 * cos(t * 0.7)) * 3.4);

          float mDist = length(p - m);
          float mGlow = exp(-mDist * 2.8) * 0.42;

          // 3D Perspective Cyber Horizon Grid
          float horizonGlow = 0.0;
          if (uv.y < 0.48) {
            float depth = 0.50 / max(0.035, 0.50 - uv.y);
            float gx = abs(fract((uv.x - 0.5) * depth * 2.1 + m.x * 0.35) - 0.5);
            float gz = abs(fract(depth * 0.85 - u_time * 0.62 - sc * 3.5) - 0.5);
            float line = smoothstep(0.05, 0.0, min(gx, gz));
            float fade = smoothstep(0.48, 0.02, uv.y) * smoothstep(0.0, 0.16, uv.y);
            horizonGlow = line * fade * 0.36;
          }

          vec3 darkBase = mix(vec3(0.018, 0.030, 0.072), vec3(0.052, 0.088, 0.175), uv.y);
          vec3 crimson = vec3(0.92, 0.12, 0.32);
          vec3 sapphire = vec3(0.06, 0.62, 0.96);
          vec3 violet = vec3(0.42, 0.36, 0.96);
          vec3 emerald = vec3(0.06, 0.76, 0.52);

          vec3 darkCol = darkBase
            + crimson * (crimsonSilk * 0.34 + mGlow * 0.58)
            + sapphire * (skySilk * 0.32 + horizonGlow * 0.95)
            + violet * (violetSilk * 0.20)
            + emerald * (plasma * 0.12 + horizonGlow * 0.40);

          vec3 lightBase = mix(vec3(0.955, 0.968, 0.995), vec3(0.915, 0.942, 0.992), uv.y);
          vec3 lightCol = lightBase
            + crimson * (crimsonSilk * 0.09 + mGlow * 0.13)
            + sapphire * (skySilk * 0.11 + horizonGlow * 0.25)
            + violet * (violetSilk * 0.07);

          gl_FragColor = vec4(mix(darkCol, lightCol, u_light), 1.0);
        }
      `;

      function compile(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      }

      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSource));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSource));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const uRes = gl.getUniformLocation(prog, "u_res");
      const uTime = gl.getUniformLocation(prog, "u_time");
      const uMouse = gl.getUniformLocation(prog, "u_mouse");
      const uScroll = gl.getUniformLocation(prog, "u_scroll");
      const uLight = gl.getUniformLocation(prog, "u_light");

      function resizeGL() {
        const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 680 ? 1.15 : 1.5);
        webglCanvas.width = Math.floor(window.innerWidth * dpr);
        webglCanvas.height = Math.floor(window.innerHeight * dpr);
        gl.viewport(0, 0, webglCanvas.width, webglCanvas.height);
      }
      resizeGL();
      window.addEventListener("resize", resizeGL);

      const t0 = performance.now();
      let smoothMx = ptrX;
      let smoothMy = ptrY;

      const drawGL = (now) => {
        const dpr = webglCanvas.width / Math.max(1, window.innerWidth);
        smoothMx += (ptrX - smoothMx) * 0.07;
        smoothMy += (ptrY - smoothMy) * 0.07;

        gl.uniform2f(uRes, webglCanvas.width, webglCanvas.height);
        gl.uniform1f(uTime, (now - t0) * 0.001);
        gl.uniform2f(uMouse, smoothMx * dpr, (window.innerHeight - smoothMy) * dpr);
        gl.uniform1f(uScroll, window.scrollY);
        gl.uniform1f(uLight, root.getAttribute("data-theme") === "light" ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        requestAnimationFrame(drawGL);
      };
      requestAnimationFrame(drawGL);
    }
  }

  /* --------------------------------------------------------------------------
     2B. ORBITAL 3D CYBER-GLOBE + COMET CURSOR TRAIL + BEAMS + FIREWORKS
  -------------------------------------------------------------------------- */
  const bgCanvas = document.getElementById("ambient-canvas");
  const trailPoints = [];
  const glitter = [];

  window.addEventListener(
    "pointermove",
    (e) => {
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (!prefersReducedMotion) {
        trailPoints.push({ x: e.clientX, y: e.clientY, life: 1.0 });
        if (trailPoints.length > 24) trailPoints.shift();
        if (Math.random() > 0.35) {
          glitter.push({
            x: e.clientX + (Math.random() - 0.5) * 14,
            y: e.clientY + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 0.9,
            vy: 0.4 + Math.random() * 1.1,
            alpha: 0.85,
            r: 1 + Math.random() * 1.6,
            rgb: Math.random() > 0.5 ? "251, 113, 133" : "56, 189, 248"
          });
          if (glitter.length > 48) glitter.shift();
        }
      }
    },
    { passive: true }
  );

  if (bgCanvas) {
    const ctx = bgCanvas.getContext("2d");
    let w = 0;
    let h = 0;
    const GRID = 68;
    let beams = [];
    let particles = [];
    let warpStars = [];
    let hexagons = [];
    let shockwaves = [];
    let sparks = [];
    let globeArcs = [];
    let globeRotY = 0.6;
    let orbitAngle = 0;

    const HUB_NODES = [
      { lat: 0.52, lon: 1.24 },  // Pakistan SOC Hub
      { lat: 0.65, lon: -1.30 }, // US East
      { lat: 0.88, lon: 0.15 },  // Frankfurt / Munich
      { lat: 0.43, lon: 0.81 },  // Riyadh / Tuwaiq
      { lat: 0.62, lon: 2.43 },  // Tokyo
      { lat: 0.02, lon: 1.81 },  // Singapore
      { lat: -0.58, lon: 2.64 }, // Sydney
      { lat: 0.90, lon: -0.02 }, // London
      { lat: -0.38, lon: -0.78 } // Sao Paulo
    ];

    function spawnThreatArc() {
      const a = HUB_NODES[Math.floor(Math.random() * HUB_NODES.length)];
      let b = HUB_NODES[0];
      if (a === b) b = HUB_NODES[(Math.floor(Math.random() * (HUB_NODES.length - 1)) + 1)];
      const palette = ["251, 113, 133", "56, 189, 248", "16, 185, 129"];
      return {
        a,
        b,
        t: 0,
        speed: 0.011 + Math.random() * 0.009,
        rgb: palette[Math.floor(Math.random() * palette.length)]
      };
    }

    function spawnBeam(initial = false) {
      const horizontal = Math.random() > 0.42;
      const palette = ["244, 63, 94", "56, 189, 248", "16, 185, 129"];
      const rgb = palette[Math.floor(Math.random() * palette.length)];
      const length = 130 + Math.random() * 170;
      const speed = 2.2 + Math.random() * 2.5;

      if (horizontal) {
        const row = Math.max(1, Math.floor((Math.random() * h) / GRID)) * GRID;
        const dir = Math.random() > 0.5 ? 1 : -1;
        return {
          horizontal: true,
          x: initial ? Math.random() * w : dir === 1 ? -length : w + length,
          y: row,
          dir,
          speed,
          length,
          rgb
        };
      }
      const col = Math.max(1, Math.floor((Math.random() * w) / GRID)) * GRID;
      return {
        horizontal: false,
        x: col,
        y: initial ? Math.random() * h : -length,
        dir: 1,
        speed: speed * 0.85,
        length,
        rgb
      };
    }

    function initScene() {
      const isMobile = w < 680;
      const count = isMobile ? 16 : Math.min(38, Math.max(20, Math.floor((w * h) / 38000)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        r: i % 4 === 0 ? 2.3 : 1.5,
        rgb: i % 3 === 0 ? "56, 189, 248" : i % 5 === 0 ? "16, 185, 129" : "251, 113, 133"
      }));
      beams = Array.from({ length: isMobile ? 5 : 9 }, () => spawnBeam(true));
      globeArcs = Array.from({ length: isMobile ? 3 : 6 }, (_, i) => {
        const arc = spawnThreatArc();
        arc.t = (i * 0.18) % 1;
        return arc;
      });
      warpStars = Array.from({ length: isMobile ? 22 : 46 }, () => ({
        x: (Math.random() - 0.5) * w * 1.6,
        y: (Math.random() - 0.5) * h * 1.6,
        z: Math.random() * w + 60
      }));
      hexagons = Array.from({ length: isMobile ? 4 : 8 }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 14 + Math.random() * 18,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.012,
        vy: -0.22 - Math.random() * 0.35,
        rgb: i % 2 === 0 ? "56, 189, 248" : "251, 113, 133"
      }));
    }

    function resizeBg() {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 680 ? 1.5 : 2);
      bgCanvas.width = w * dpr;
      bgCanvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    }

    resizeBg();
    window.addEventListener("resize", resizeBg);

    window.addEventListener(
      "pointerdown",
      (e) => {
        if (prefersReducedMotion) return;
        shockwaves.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.8, rgb: "251, 113, 133" });
        shockwaves.push({ x: e.clientX, y: e.clientY, r: 14, alpha: 0.55, rgb: "56, 189, 248" });
        for (let s = 0; s < 18; s++) {
          const ang = (Math.PI * 2 * s) / 18 + Math.random() * 0.25;
          const spd = 2.0 + Math.random() * 4.2;
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            alpha: 1.0,
            rgb: s % 3 === 0 ? "16, 185, 129" : s % 2 === 0 ? "251, 113, 133" : "56, 189, 248"
          });
        }
      },
      { passive: true }
    );

    function project3D(lat, lon, rad, cx, cy, rotY, tiltX) {
      const cosLat = Math.cos(lat);
      const x0 = rad * cosLat * Math.sin(lon + rotY);
      const y0 = -rad * Math.sin(lat);
      const z0 = rad * cosLat * Math.cos(lon + rotY);

      const cosT = Math.cos(tiltX);
      const sinT = Math.sin(tiltX);
      return {
        x: cx + x0,
        y: cy + (y0 * cosT - z0 * sinT),
        z: y0 * sinT + z0 * cosT
      };
    }

    function drawGlobe(isLight) {
      const isMobile = w < 760;
      const cx = w > 960 ? w * 0.73 : w * 0.5;
      const cy = isMobile ? h * 0.36 : h * 0.48;
      const radius = Math.min(w, h) * (isMobile ? 0.38 : 0.37);
      const tiltX = 0.34 + ((ptrY / Math.max(1, h)) - 0.5) * 0.16;

      // Atmospheric Core Glow
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius * 1.35);
      halo.addColorStop(0, isLight ? "rgba(14, 165, 233, 0.06)" : "rgba(56, 189, 248, 0.12)");
      halo.addColorStop(0.55, isLight ? "rgba(225, 29, 72, 0.04)" : "rgba(225, 29, 72, 0.09)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Dual Tilted Orbital Satellite Rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.36);
      ctx.strokeStyle = isLight ? "rgba(225, 29, 72, 0.14)" : "rgba(251, 113, 133, 0.22)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.24, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      const satX = Math.cos(orbitAngle) * radius * 1.24;
      const satY = Math.sin(orbitAngle) * radius * 0.34;
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(satX, satY, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(0.42);
      ctx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.14)" : "rgba(56, 189, 248, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.16, radius * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      const sat2X = Math.cos(-orbitAngle * 1.3) * radius * 1.16;
      const sat2Y = Math.sin(-orbitAngle * 1.3) * radius * 0.28;
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(sat2X, sat2Y, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Sphere Rim
      ctx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.2)" : "rgba(56, 189, 248, 0.28)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Meridians & Parallels
      const meridians = isMobile ? 8 : 12;
      for (let m = 0; m < meridians; m++) {
        const lon = (m * Math.PI * 2) / meridians;
        ctx.beginPath();
        for (let step = 0; step <= 28; step++) {
          const lat = -Math.PI / 2 + (step * Math.PI) / 28;
          const pt = project3D(lat, lon, radius, cx, cy, globeRotY, tiltX);
          if (step === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.06)" : "rgba(148, 163, 184, 0.11)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let l = -3; l <= 3; l++) {
        const lat = (l * Math.PI) / 8;
        ctx.beginPath();
        for (let step = 0; step <= 36; step++) {
          const lon = (step * Math.PI * 2) / 36;
          const pt = project3D(lat, lon, radius, cx, cy, globeRotY, tiltX);
          if (step === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.055)" : "rgba(148, 163, 184, 0.095)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Hub Beacons
      HUB_NODES.forEach((hub, idx) => {
        const pt = project3D(hub.lat, hub.lon, radius, cx, cy, globeRotY, tiltX);
        if (pt.z > -radius * 0.15) {
          ctx.fillStyle = idx === 0 ? "#10b981" : "#fb7185";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, idx === 0 ? 4 : 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Live Curved 3D Threat-Intel Arcs
      for (let i = 0; i < globeArcs.length; i++) {
        const arc = globeArcs[i];
        arc.t += arc.speed;
        if (arc.t >= 1.18) {
          globeArcs[i] = spawnThreatArc();
          continue;
        }

        const pStart = project3D(arc.a.lat, arc.a.lon, radius, cx, cy, globeRotY, tiltX);
        const pEnd = project3D(arc.b.lat, arc.b.lon, radius, cx, cy, globeRotY, tiltX);
        const midLat = (arc.a.lat + arc.b.lat) * 0.5;
        const midLon = (arc.a.lon + arc.b.lon) * 0.5;
        const pMid = project3D(midLat, midLon, radius * 1.34, cx, cy, globeRotY, tiltX);

        const maxU = Math.min(1, arc.t);
        const minU = Math.max(0, arc.t - 0.42);

        ctx.beginPath();
        let headX = pStart.x;
        let headY = pStart.y;
        const segs = 18;
        for (let s = 0; s <= segs; s++) {
          const u = minU + ((maxU - minU) * s) / segs;
          const inv = 1 - u;
          const x = inv * inv * pStart.x + 2 * inv * u * pMid.x + u * u * pEnd.x;
          const y = inv * inv * pStart.y + 2 * inv * u * pMid.y + u * u * pEnd.y;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          if (s === segs) {
            headX = x;
            headY = y;
          }
        }
        ctx.strokeStyle = `rgba(${arc.rgb}, ${isLight ? 0.6 : 0.9})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Glowing Laser Head on Arc
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(headX, headY, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (arc.t > 0.92 && pEnd.z > -radius * 0.2) {
          const ringP = (arc.t - 0.92) / 0.26;
          ctx.strokeStyle = `rgba(${arc.rgb}, ${(1 - ringP) * 0.9})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(pEnd.x, pEnd.y, 4 + ringP * 20, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      const renderFX = () => {
        const isLight = root.getAttribute("data-theme") === "light";
        ctx.clearRect(0, 0, w, h);

        // Subtle Grid
        ctx.lineWidth = 1;
        ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.04)" : "rgba(148, 163, 184, 0.05)";
        ctx.beginPath();
        for (let x = 0; x <= w; x += GRID) {
          ctx.moveTo(x + 0.5, 0);
          ctx.lineTo(x + 0.5, h);
        }
        for (let y = 0; y <= h; y += GRID) {
          ctx.moveTo(0, y + 0.5);
          ctx.lineTo(w, y + 0.5);
        }
        ctx.stroke();

        // 1. 3D Hyperspace Warp Stars & Floating Cyber Hexagons
        const warpSpeed = 2.2 + Math.min(14, Math.abs(scrollVel) * 0.45);
        for (let s = 0; s < warpStars.length; s++) {
          const st = warpStars[s];
          st.z -= warpSpeed;
          if (st.z <= 12) {
            st.x = (Math.random() - 0.5) * w * 1.6;
            st.y = (Math.random() - 0.5) * h * 1.6;
            st.z = w;
          }
          const k = 260 / st.z;
          const sx = w * 0.5 + st.x * k;
          const sy = h * 0.45 + st.y * k;
          if (sx >= 0 && sx <= w && sy >= 0 && sy <= h) {
            const rad = Math.max(0.6, (1 - st.z / w) * 2.3);
            const al = (1 - st.z / w) * (isLight ? 0.32 : 0.65);
            ctx.fillStyle = `rgba(186, 230, 253, ${al.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        for (let hx = 0; hx < hexagons.length; hx++) {
          const hex = hexagons[hx];
          hex.y += hex.vy;
          hex.rot += hex.vRot;
          if (hex.y < -40) {
            hex.y = h + 40;
            hex.x = Math.random() * w;
          }
          ctx.save();
          ctx.translate(hex.x, hex.y);
          ctx.rotate(hex.rot);
          ctx.strokeStyle = `rgba(${hex.rgb}, ${isLight ? 0.12 : 0.2})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          for (let side = 0; side < 6; side++) {
            const a = (Math.PI / 3) * side;
            const px = Math.cos(a) * hex.size;
            const py = Math.sin(a) * hex.size;
            if (side === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        }

        // 1B. Scroll-Accelerated 3D Globe + Satellite Rings
        globeRotY += 0.0044 + Math.min(0.03, Math.abs(scrollVel) * 0.0008);
        orbitAngle += 0.016;
        drawGlobe(isLight);

        // 2. Grid Light-Beams
        for (let i = 0; i < beams.length; i++) {
          const b = beams[i];
          if (b.horizontal) {
            b.x += b.speed * b.dir;
            const tailX = b.x - b.length * b.dir;
            const grad = ctx.createLinearGradient(tailX, b.y, b.x, b.y);
            grad.addColorStop(0, `rgba(${b.rgb}, 0)`);
            grad.addColorStop(0.85, `rgba(${b.rgb}, ${isLight ? 0.52 : 0.78})`);
            grad.addColorStop(1, isLight ? `rgba(${b.rgb}, 0.92)` : "rgba(255, 255, 255, 0.98)");
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(tailX, b.y + 0.5);
            ctx.lineTo(b.x, b.y + 0.5);
            ctx.stroke();
            if ((b.dir === 1 && tailX > w + 40) || (b.dir === -1 && tailX < -40)) beams[i] = spawnBeam(false);
          } else {
            b.y += b.speed;
            const tailY = b.y - b.length;
            const grad = ctx.createLinearGradient(b.x, tailY, b.x, b.y);
            grad.addColorStop(0, `rgba(${b.rgb}, 0)`);
            grad.addColorStop(0.85, `rgba(${b.rgb}, ${isLight ? 0.52 : 0.78})`);
            grad.addColorStop(1, isLight ? `rgba(${b.rgb}, 0.92)` : "rgba(255, 255, 255, 0.98)");
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(b.x + 0.5, tailY);
            ctx.lineTo(b.x + 0.5, b.y);
            ctx.stroke();
            if (tailY > h + 40) beams[i] = spawnBeam(false);
          }
        }

        // 3. Constellation Nodes + Mouse Magnet Web
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < 135) {
              const a = (1 - dist / 135) * (isLight ? 0.1 : 0.18);
              ctx.strokeStyle = `rgba(${p.rgb}, ${a.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }

          if (ptrX > 0 && ptrY > 0 && hasFinePointer) {
            const mDist = Math.hypot(p.x - ptrX, p.y - ptrY);
            if (mDist < 190) {
              const ma = (1 - mDist / 190) * 0.55;
              ctx.strokeStyle = `rgba(251, 113, 133, ${ma.toFixed(3)})`;
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(ptrX, ptrY);
              ctx.stroke();
            }
          }

          ctx.fillStyle = `rgba(${p.rgb}, ${isLight ? 0.5 : 0.78})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // 4. Silky Glowing Neon Comet Trail (Mouse & Mobile Touch)
        if (trailPoints.length > 1) {
          for (let t = 1; t < trailPoints.length; t++) {
            const prev = trailPoints[t - 1];
            const curr = trailPoints[t];
            curr.life *= 0.92;
            const ratio = t / trailPoints.length;
            const alpha = ratio * curr.life * (isLight ? 0.38 : 0.65);
            if (alpha > 0.02) {
              ctx.strokeStyle = t % 2 === 0 ? `rgba(251, 113, 133, ${alpha.toFixed(3)})` : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
              ctx.lineWidth = ratio * 4.5;
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(curr.x, curr.y);
              ctx.stroke();
            }
          }
          while (trailPoints.length && trailPoints[0].life < 0.05) {
            trailPoints.shift();
          }
        }

        for (let g = glitter.length - 1; g >= 0; g--) {
          const glt = glitter[g];
          glt.x += glt.vx;
          glt.y += glt.vy;
          glt.alpha *= 0.94;
          ctx.fillStyle = `rgba(${glt.rgb}, ${glt.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(glt.x, glt.y, glt.r, 0, Math.PI * 2);
          ctx.fill();
          if (glt.alpha < 0.04) glitter.splice(g, 1);
        }

        // 5. Click Fireworks & Dual Sonar Shockwaves
        for (let k = shockwaves.length - 1; k >= 0; k--) {
          const sw = shockwaves[k];
          sw.r += 5.6;
          sw.alpha *= 0.93;
          ctx.strokeStyle = `rgba(${sw.rgb}, ${sw.alpha.toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
          if (sw.alpha < 0.02) shockwaves.splice(k, 1);
        }

        for (let s = sparks.length - 1; s >= 0; s--) {
          const sp = sparks[s];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.06; // subtle gravity
          sp.vx *= 0.96;
          sp.alpha *= 0.92;
          ctx.fillStyle = `rgba(${sp.rgb}, ${sp.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2.3, 0, Math.PI * 2);
          ctx.fill();
          if (sp.alpha < 0.03) sparks.splice(s, 1);
        }

        requestAnimationFrame(renderFX);
      };
      requestAnimationFrame(renderFX);
    }
  }

  /* --------------------------------------------------------------------------
     3. HERO CHARACTER-BY-CHARACTER 3D FLIP-IN + CURSOR RING + MAGNETIC + TILT
  -------------------------------------------------------------------------- */
  const heroNameTarget = document.getElementById("hero-name-chars");
  if (heroNameTarget && !prefersReducedMotion) {
    const words = heroNameTarget.textContent.trim().split(/\s+/);
    let charIndex = 0;
    heroNameTarget.innerHTML = words
      .map((word) => {
        const chars = word
          .split("")
          .map((ch) => {
            const delay = 140 + charIndex * 34;
            charIndex++;
            return `<span class="hero-char" style="--cd:${delay}ms">${ch}</span>`;
          })
          .join("");
        return `<span class="word-box">${chars}</span>`;
      })
      .join(" ");

    // Interactive Gaussian Neighbor-Wave + Periodic Autonomous Shimmer Wave
    const allHeroChars = Array.from(heroNameTarget.querySelectorAll(".hero-char"));
    allHeroChars.forEach((chEl, idx) => {
      chEl.addEventListener("pointerenter", () => {
        allHeroChars.forEach((c) => c.classList.remove("wave-1", "wave-2"));
        chEl.classList.add("wave-1");
        allHeroChars[idx - 1]?.classList.add("wave-2");
        allHeroChars[idx + 1]?.classList.add("wave-2");
      });
    });
    heroNameTarget.addEventListener("pointerleave", () => {
      allHeroChars.forEach((c) => c.classList.remove("wave-1", "wave-2"));
    });

    let autoWavePos = -2;
    setInterval(() => {
      if (heroNameTarget.matches(":hover")) return;
      autoWavePos = -1;
      const waveIv = setInterval(() => {
        allHeroChars.forEach((c) => c.classList.remove("wave-1", "wave-2"));
        if (autoWavePos >= 0 && autoWavePos < allHeroChars.length) {
          allHeroChars[autoWavePos]?.classList.add("wave-1");
          allHeroChars[autoWavePos - 1]?.classList.add("wave-2");
          allHeroChars[autoWavePos + 1]?.classList.add("wave-2");
        }
        autoWavePos++;
        if (autoWavePos > allHeroChars.length + 1) {
          allHeroChars.forEach((c) => c.classList.remove("wave-1", "wave-2"));
          clearInterval(waveIv);
        }
      }, 65);
    }, 5200);
  }

  const cursorGlow = document.getElementById("cursor-glow");
  if (hasFinePointer && !prefersReducedMotion) {
    let cx = ptrX;
    let cy = ptrY;

    window.addEventListener(
      "pointermove",
      (e) => {
        if (cursorGlow) {
          const hovered = e.target.closest("a, button, [data-open-project], [data-open-cert]");
          cursorGlow.classList.toggle("is-hover", Boolean(hovered));
        }
        const card = e.target.closest(".card-beam");
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      },
      { passive: true }
    );

    if (cursorGlow) {
      const loopCursor = () => {
        cx += (ptrX - cx) * 0.22;
        cy += (ptrY - cy) * 0.22;
        cursorGlow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        requestAnimationFrame(loopCursor);
      };
      requestAnimationFrame(loopCursor);
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn || prefersReducedMotion) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const span = document.createElement("span");
    span.className = "click-ripple";
    span.style.width = `${size}px`;
    span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(span);
    setTimeout(() => span.remove(), 620);
  });

  function attachMagnetic(selector, strength = 0.22) {
    if (!hasFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * strength;
        const dy = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  function attach3DTilt(selector, maxDeg = 5.5) {
    if (!hasFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(selector).forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rotY = (px - 0.5) * maxDeg * 2;
        const rotX = (0.5 - py) * maxDeg * 2;
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px)`;
        card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. TOAST & CLIPBOARD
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

  /* --------------------------------------------------------------------------
     5. SCROLL-VELOCITY LIQUID PHYSICS, SCROLL ORB & MARQUEE
  -------------------------------------------------------------------------- */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const progressBar = document.getElementById("scroll-progress-bar");
  const scrollOrbBtn = document.getElementById("scroll-orb-btn");
  const scrollOrbCircle = document.getElementById("scroll-orb-circle");
  const timelineWrap = document.getElementById("experience-timeline");
  const timelineLaser = document.getElementById("timeline-laser");
  const ORB_CIRCUMFERENCE = 138.2;

  scrollOrbBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      scrollVel = y - lastScrollY;
      lastScrollY = y;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

      if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;

      if (scrollOrbBtn) {
        scrollOrbBtn.classList.toggle("is-shown", y > 280);
        if (scrollOrbCircle) {
          scrollOrbCircle.style.strokeDashoffset = (ORB_CIRCUMFERENCE * (1 - ratio)).toFixed(1);
        }
      }

      if (timelineWrap && timelineLaser) {
        const rect = timelineWrap.getBoundingClientRect();
        const triggerPoint = window.innerHeight * 0.72;
        const progress = Math.min(1, Math.max(0, (triggerPoint - rect.top) / rect.height));
        timelineLaser.style.transform = `scaleY(${progress.toFixed(3)})`;
      }
    },
    { passive: true }
  );

  // Scroll-Spy
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const observedSections = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (observedSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navAnchors.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-30% 0px -58% 0px" }
    );
    observedSections.forEach((sec) => spy.observe(sec));
  }

  // Velocity Marquee + Subtle Scroll-Velocity Card Physics
  const marqueeTrack = document.getElementById("marquee-track");
  if (!prefersReducedMotion) {
    let xPos = 0;
    let dir = -1;
    let boost = 0;
    let smoothSkew = 0;

    const tickMotion = () => {
      const targetSkew = Math.max(-1.6, Math.min(1.6, scrollVel * 0.045));
      smoothSkew += (targetSkew - smoothSkew) * 0.14;

      if (Math.abs(scrollVel) > 0.5) {
        dir = scrollVel > 0 ? -1 : 1;
        boost = Math.min(4.8, Math.abs(scrollVel) * 0.15);
        scrollVel *= 0.88;
      } else {
        boost *= 0.93;
      }

      if (marqueeTrack) {
        xPos += (0.78 + boost) * dir;
        const half = marqueeTrack.scrollWidth / 2;
        if (half > 0) {
          if (xPos <= -half) xPos += half;
          if (xPos > 0) xPos -= half;
        }
        marqueeTrack.style.transform = `translate3d(${xPos.toFixed(2)}px, 0, 0)`;
      }

      if (Math.abs(smoothSkew) > 0.04) {
        document.querySelectorAll(".projects-grid, .ctf-grid, .certs-grid").forEach((grid) => {
          grid.style.transform = `skewY(${smoothSkew.toFixed(2)}deg)`;
        });
      }

      requestAnimationFrame(tickMotion);
    };
    requestAnimationFrame(tickMotion);
  }

  /* --------------------------------------------------------------------------
     6. HERO TYPEWRITER & 6 OFFICIAL ECOSYSTEM PLATFORMS
  -------------------------------------------------------------------------- */
  const typedEl = document.getElementById("typed-role");
  if (typedEl && DATA.profile.typedRoles.length) {
    if (prefersReducedMotion) {
      typedEl.textContent = DATA.profile.typedRoles[0];
    } else {
      let rIdx = 0;
      let cIdx = 0;
      let del = false;
      const typeLoop = () => {
        const word = DATA.profile.typedRoles[rIdx];
        if (!del) {
          cIdx++;
          typedEl.textContent = word.slice(0, cIdx);
          if (cIdx === word.length) {
            del = true;
            setTimeout(typeLoop, 2200);
            return;
          }
          setTimeout(typeLoop, 38);
        } else {
          cIdx--;
          typedEl.textContent = word.slice(0, cIdx);
          if (cIdx === 0) {
            del = false;
            rIdx = (rIdx + 1) % DATA.profile.typedRoles.length;
            setTimeout(typeLoop, 240);
            return;
          }
          setTimeout(typeLoop, 20);
        }
      };
      typeLoop();
    }
  }

  const heroSocials = document.getElementById("hero-socials");
  if (heroSocials) {
    heroSocials.innerHTML = DATA.platforms
      .map(
        (p) => `
        <a class="social-chip" href="${p.url}" target="_blank" rel="noopener noreferrer" title="${p.name} — ${p.handle}">
          <span style="color:${p.color}">${p.svg}</span>
          <span>${p.name}</span>
        </a>`
      )
      .join("");
  }

  const directoryGrid = document.getElementById("directory-grid");
  if (directoryGrid) {
    directoryGrid.innerHTML = DATA.platforms
      .map(
        (p) => `
        <a class="card-beam dir-item" href="${p.url}" target="_blank" rel="noopener noreferrer">
          <div class="dir-item__left">
            <div class="dir-item__icon" style="color:${p.color}">${p.svg}</div>
            <div style="min-width:0">
              <div class="dir-item__name">${p.name}</div>
              <div class="dir-item__handle">${p.handle}</div>
            </div>
          </div>
          <span class="kinetic-arrow" aria-hidden="true"><span>↗</span><span>↗</span></span>
        </a>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     7. SENTINELMESH 4-AGENT AUTO-CYCLING LIVE SOC COMMAND DECK
  -------------------------------------------------------------------------- */
  const socStepsEl = document.getElementById("soc-agent-steps");
  const socTermStatus = document.getElementById("soc-terminal-status");
  const socTermLatency = document.getElementById("soc-terminal-latency");
  const socTermBody = document.getElementById("soc-terminal-body");
  const socAutoBtn = document.getElementById("soc-autoplay-btn");
  const socSection = document.getElementById("soc-lab");

  let currentSocIdx = 0;
  let socTimer = null;
  let manualPaused = false;

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  const playSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
  const pauseSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;

  function renderSocAgent(idx, cycling = false) {
    currentSocIdx = idx;
    const agent = DATA.socAgents[idx];
    if (!agent) return;

    socStepsEl?.querySelectorAll(".soc-node-btn").forEach((btn, i) => {
      const active = i === idx;
      btn.classList.remove("is-cycling");
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active && cycling) {
        void btn.offsetWidth;
        btn.classList.add("is-cycling");
      }
    });

    if (socTermStatus) socTermStatus.textContent = agent.status;
    if (socTermLatency) socTermLatency.textContent = `Latency: ${agent.latency}`;
    if (socTermBody) {
      const linesHtml = agent.log
        .split("\n")
        .map((line, lineIdx) => {
          const safe = escapeHtml(line)
            .replace(/^(\[[^\]]+\])/, `<span class="term-ts">$1</span>`)
            .replace(/(\[[A-Z-]+\])/, `<span class="term-tag">$1</span>`);
          return `<span class="term-line" style="--td:${lineIdx * 75}ms">${safe}</span>`;
        })
        .join("");

      socTermBody.innerHTML = `
        <div style="margin-bottom:12px;color:#cbd5e1;font-family:var(--font-sans);font-size:0.84rem">
          <strong style="color:#ffffff">Stage ${agent.step} — ${escapeHtml(agent.name)}:</strong> ${escapeHtml(agent.summary)}
        </div>
        ${linesHtml}
        <pre class="term-json">${escapeHtml(agent.payload)}</pre>
      `;
    }
  }

  function startSocAutoLoop() {
    if (prefersReducedMotion || socTimer) return;
    if (socAutoBtn) socAutoBtn.innerHTML = `${pauseSvg} <span>Live Stream Active</span>`;
    renderSocAgent(currentSocIdx, true);
    socTimer = setInterval(() => {
      currentSocIdx = (currentSocIdx + 1) % DATA.socAgents.length;
      renderSocAgent(currentSocIdx, true);
    }, 3400);
  }

  function stopSocSim() {
    if (socTimer) {
      clearInterval(socTimer);
      socTimer = null;
    }
    socStepsEl?.querySelectorAll(".soc-node-btn").forEach((b) => b.classList.remove("is-cycling"));
    if (socAutoBtn) socAutoBtn.innerHTML = `${playSvg} <span>Simulate Attack Triage</span>`;
  }

  if (socStepsEl) {
    socStepsEl.innerHTML = DATA.socAgents
      .map(
        (a, i) => `
        <button type="button" class="soc-node-btn ${i === 0 ? "is-active" : ""}" data-agent-idx="${i}" role="tab" aria-selected="${i === 0}">
          <span class="soc-node-btn__idx">${a.step}</span>
          <span>
            <span class="soc-node-btn__title">${a.name}</span>
            <span class="soc-node-btn__sub">${a.role}</span>
          </span>
          <span class="mono" style="font-size:0.7rem;color:var(--ink-muted)">${a.latency}</span>
          <span class="soc-node-progress" aria-hidden="true"></span>
        </button>`
      )
      .join("");

    socStepsEl.querySelectorAll(".soc-node-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        manualPaused = true;
        stopSocSim();
        renderSocAgent(Number(btn.getAttribute("data-agent-idx")), false);
      });
    });
    renderSocAgent(0, false);
  }

  if (socSection && !prefersReducedMotion) {
    new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !manualPaused) startSocAutoLoop();
        else if (!entries[0].isIntersecting) stopSocSim();
      },
      { threshold: 0.2 }
    ).observe(socSection);
  }

  socAutoBtn?.addEventListener("click", () => {
    if (socTimer) {
      manualPaused = true;
      stopSocSim();
      return;
    }
    manualPaused = false;
    startSocAutoLoop();
  });

  /* --------------------------------------------------------------------------
     8. ALL 8 PROJECTS WITH LIVE ANIMATED MICRO-SIMULATION STAGES
  -------------------------------------------------------------------------- */
  const stageVisuals = {
    sentinelmesh: `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <circle cx="120" cy="78" r="50" stroke="rgba(148,163,184,0.18)" stroke-dasharray="4 4"/>
        <circle cx="120" cy="78" r="30" stroke="rgba(225,29,72,0.4)"/>
        <line x1="70" y1="78" x2="170" y2="78" stroke="rgba(148,163,184,0.2)"/>
        <line x1="120" y1="28" x2="120" y2="128" stroke="rgba(148,163,184,0.2)"/>
        <g class="anim-orbit">
          <circle cx="120" cy="28" r="5" fill="#fb7185"/>
          <circle cx="170" cy="78" r="4" fill="#38bdf8"/>
          <circle cx="70" cy="78" r="4" fill="#10b981"/>
        </g>
        <circle cx="120" cy="78" r="10" fill="#e11d48"/>
        <text x="120" y="146" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">4-AGENT NEO4J BLAST GRAPH</text>
      </svg>`,
    "caipsd-event-qr": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <rect x="82" y="28" width="76" height="76" rx="8" stroke="rgba(148,163,184,0.3)" stroke-width="1.5"/>
        <rect x="92" y="38" width="20" height="20" rx="3" stroke="#f8fafc" stroke-width="2"/>
        <rect x="98" y="44" width="8" height="8" fill="#e11d48"/>
        <rect x="128" y="38" width="20" height="20" rx="3" stroke="#f8fafc" stroke-width="2"/>
        <rect x="92" y="74" width="20" height="20" rx="3" stroke="#f8fafc" stroke-width="2"/>
        <rect x="126" y="76" width="18" height="18" rx="3" fill="rgba(16,185,129,0.75)"/>
        <line class="anim-qr-laser" x1="70" y1="66" x2="170" y2="66" stroke="#fb7185" stroke-width="2.5"/>
        <text x="120" y="138" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="9">16-CHAR CRYPTO QR // VERIFIED</text>
      </svg>`,
    "internsync-ai": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <g stroke="rgba(148,163,184,0.22)">
          <rect x="52" y="30" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="100" y="30" width="40" height="24" rx="5" fill="rgba(225,29,72,0.3)" stroke="#fb7185"/>
          <rect x="148" y="30" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="52" y="62" width="40" height="24" rx="5" fill="rgba(56,189,248,0.25)" stroke="#38bdf8"/>
          <rect x="100" y="62" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="148" y="62" width="40" height="24" rx="5" fill="rgba(16,185,129,0.25)" stroke="#10b981"/>
          <rect x="52" y="94" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="100" y="94" width="40" height="24" rx="5" fill="rgba(225,29,72,0.3)" stroke="#fb7185"/>
          <rect x="148" y="94" width="40" height="24" rx="5"/>
        </g>
        <text x="120" y="142" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">SCRYPT AUTH + AI SLOT MATCHER</text>
      </svg>`,
    faceattend: `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <g class="anim-blink">
          <path d="M62 76C82 48 158 48 178 76C158 104 82 104 62 76Z" stroke="#f8fafc" stroke-width="1.6"/>
          <circle cx="120" cy="76" r="15" stroke="#fb7185" stroke-width="2"/>
          <circle cx="120" cy="76" r="5.5" fill="#10b981"/>
        </g>
        <line x1="48" y1="76" x2="192" y2="76" stroke="rgba(56,189,248,0.35)" stroke-dasharray="3 3"/>
        <text x="120" y="138" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="9">EAR: 0.31 // BLINK LIVENESS PASS</text>
      </svg>`,
    "interview-coach": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <rect class="anim-eq-1" x="68" y="48" width="8" height="60" rx="4" fill="#38bdf8"/>
        <rect class="anim-eq-2" x="86" y="38" width="8" height="80" rx="4" fill="#fb7185"/>
        <rect class="anim-eq-3" x="104" y="44" width="8" height="68" rx="4" fill="#e11d48"/>
        <rect class="anim-eq-1" x="122" y="34" width="8" height="88" rx="4" fill="#10b981"/>
        <rect class="anim-eq-2" x="140" y="46" width="8" height="64" rx="4" fill="#38bdf8"/>
        <rect class="anim-eq-3" x="158" y="52" width="8" height="52" rx="4" fill="#fb7185"/>
        <text x="120" y="142" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="9">VOICE AI // STAR RUBRIC 94%</text>
      </svg>`,
    "rbac-auth": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <path class="anim-pulse-node" d="M120 26L164 44V76C164 103 145 119 120 126C95 119 76 103 76 76V44L120 26Z" stroke="#fb7185" stroke-width="1.8" fill="rgba(225,29,72,0.12)"/>
        <path d="M120 42L148 54V75C148 93 136 104 120 110C104 104 92 93 92 75V54L120 42Z" stroke="#38bdf8" stroke-width="1.4"/>
        <circle cx="120" cy="74" r="7" fill="#10b981"/>
        <text x="120" y="143" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">4-TIER RBAC // JWT + BCRYPT</text>
      </svg>`,
    dtrs: `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <line x1="58" y1="74" x2="182" y2="74" stroke="rgba(148,163,184,0.3)" stroke-width="2"/>
        <line class="flow-pulse" x1="58" y1="74" x2="182" y2="74" stroke="#10b981" stroke-width="3"/>
        <circle cx="62" cy="74" r="11" fill="#0e1525" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="120" cy="74" r="11" fill="#0e1525" stroke="#fb7185" stroke-width="2"/>
        <circle cx="178" cy="74" r="11" fill="#10b981"/>
        <text x="120" y="138" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">SUBMIT → REVIEW → AUTO-PDF</text>
      </svg>`,
    "caipsd-portal": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <rect x="46" y="50" width="54" height="46" rx="8" stroke="#38bdf8" stroke-width="1.6" fill="rgba(56,189,248,0.1)"/>
        <rect x="140" y="50" width="54" height="46" rx="8" stroke="#10b981" stroke-width="1.6" fill="rgba(16,185,129,0.1)"/>
        <line class="flow-pulse" x1="100" y1="66" x2="140" y2="66" stroke="#fb7185" stroke-width="2.5"/>
        <line class="flow-pulse" x1="140" y1="80" x2="100" y2="80" stroke="#10b981" stroke-width="2.5"/>
        <text x="120" y="138" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">2-WAY SYNC + DOCKER AUDIT</text>
      </svg>`
  };

  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    projectsGrid.innerHTML = DATA.projects
      .map((p, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        return `
        <article class="card-beam work-card reveal" style="--stagger:${(idx % 2) * 80}ms" data-project-cat="${p.category}">
          <div class="work-card__stage" data-open-project="${p.id}" style="cursor:pointer">
            <span class="work-card__num">SYS // ${num}</span>
            <span class="work-card__cat"><span style="color:#10b981">●</span> ${p.categoryLabel}</span>
            <span class="stage-bracket stage-bracket--bl" aria-hidden="true"></span>
            <span class="stage-bracket stage-bracket--br" aria-hidden="true"></span>
            ${stageVisuals[p.id] || ""}
          </div>
          <div class="work-card__body">
            <div>
              <div class="work-card__period">${p.period}</div>
              <h3 class="work-card__title">${p.title}</h3>
              <p class="work-card__summary">${p.summary}</p>
              <div class="chip-row">
                ${p.stack.slice(0, 5).map((t) => `<span class="chip">${t}</span>`).join("")}
              </div>
            </div>
            <div class="work-card__foot">
              <button type="button" class="action-link" data-open-project="${p.id}">
                <span>Inspect Architecture</span>
                <span>→</span>
              </button>
              <a class="mini-btn" href="${p.repo}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  document.querySelectorAll("[data-project-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.getAttribute("data-project-filter");
      document.querySelectorAll("[data-project-filter]").forEach((p) => p.classList.toggle("is-active", p === pill));
      document.querySelectorAll(".work-card").forEach((el) => {
        el.hidden = !(cat === "all" || el.getAttribute("data-project-cat") === cat);
      });
    });
  });

  const projectModal = document.getElementById("project-modal");
  const projectModalTitle = document.getElementById("project-modal-title");
  const projectModalBody = document.getElementById("project-modal-body");
  const projectModalRepo = document.getElementById("project-modal-repo");

  function openProjectModal(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p || !projectModal) return;
    projectModalTitle.textContent = p.title;
    projectModalBody.innerHTML = `
      <div style="padding:22px 24px;display:flex;flex-direction:column;gap:18px">
        <div>
          <span class="mono" style="font-size:0.73rem;color:var(--crimson-bright)">${p.period} · ${p.categoryLabel}</span>
          <h4 style="font-family:var(--font-display);font-size:1.2rem;margin-top:4px">${p.subtitle}</h4>
        </div>
        <p style="color:var(--ink-secondary)">${p.summary}</p>
        <div style="padding:16px 18px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border)">
          <div class="mono" style="font-size:0.69rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-muted);margin-bottom:6px">System Architecture & Security Controls</div>
          <p style="font-size:0.89rem;color:var(--ink)">${p.architecture}</p>
        </div>
        <div>
          <div class="mono" style="font-size:0.69rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-muted);margin-bottom:8px">Key Deliverables</div>
          <ul class="clean-list">
            ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="mono" style="font-size:0.69rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-muted);margin-bottom:8px">Technology Stack</div>
          <div class="chip-row">
            ${p.stack.map((t) => `<span class="chip">${t}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
    projectModalRepo.href = p.repo;
    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) openProjectModal(trigger.getAttribute("data-open-project"));
  });

  /* --------------------------------------------------------------------------
     9. CTF SCOREBOARD & HOLOGRAPHIC CERTIFICATE VAULT
  -------------------------------------------------------------------------- */
  const ctfGrid = document.getElementById("ctf-grid");
  if (ctfGrid) {
    ctfGrid.innerHTML = DATA.ctfScoreboard
      .map((c, idx) => {
        const rankCls = c.pillStyle === "emerald" ? "ctf-rank" : "ctf-rank ctf-rank--crimson";
        return `
        <article class="card-beam ctf-card reveal" style="--stagger:${(idx % 2) * 75}ms">
          <div class="ctf-card__top">
            <div>
              <h3 class="ctf-card__title">${c.event}</h3>
              <div class="ctf-card__org">${c.org}</div>
            </div>
            <span class="${rankCls}">${c.rank}</span>
          </div>
          <div>
            <div class="ctf-meter__labels">
              <span>${c.solved}</span>
              <span>${c.points}</span>
            </div>
            <div class="ctf-meter__track">
              <div class="ctf-meter__fill" style="width:${c.percent}%"></div>
            </div>
          </div>
          <div class="ctf-card__foot">
            <span class="mono">${c.date}</span>
            ${
              c.certId
                ? `<button type="button" class="action-link" style="font-size:0.78rem" data-open-cert="${c.certId}">Inspect Certificate →</button>`
                : `<span class="mono" style="color:var(--emerald)">100% Full Clear</span>`
            }
          </div>
        </article>`;
      })
      .join("");
  }

  const expandSvg = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`;

  const certsGrid = document.getElementById("certs-grid");
  if (certsGrid) {
    certsGrid.innerHTML = DATA.certificates
      .map(
        (cert, idx) => `
        <article class="card-beam cert-card reveal" style="--stagger:${(idx % 3) * 65}ms" data-cert-cat="${cert.category}">
          <button type="button" class="cert-preview-btn" data-open-cert="${cert.id}" aria-label="Inspect certificate: ${cert.title}">
            <img src="${cert.image}" alt="${cert.title} — ${cert.issuer}" loading="lazy" decoding="async" />
            <span class="cert-holo-seal">VERIFIED SEAL</span>
            <span class="cert-inspect-tag">${expandSvg} <span>Expand</span></span>
          </button>
          <div class="cert-card__body">
            <div>
              <div class="cert-card__issuer">${cert.issuer}</div>
              <h3 class="cert-card__title">${cert.title}</h3>
              <p class="cert-card__desc">${cert.detail}</p>
            </div>
            <div class="cert-card__foot">
              <span>${cert.date}</span>
              ${
                cert.verifyUrl
                  ? `<a class="action-link" style="font-size:0.75rem" href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer">Verify ↗</a>`
                  : `<span style="color:var(--emerald)">Official Record</span>`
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

  const certModal = document.getElementById("cert-modal");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalImg = document.getElementById("cert-modal-img");
  const certModalMeta = document.getElementById("cert-modal-meta");
  const certModalVerify = document.getElementById("cert-modal-verify");
  const certModalRaw = document.getElementById("cert-modal-raw");
  let currentCertIdx = 0;

  function openCertByIndex(idx) {
    if (!certModal) return;
    currentCertIdx = (idx + DATA.certificates.length) % DATA.certificates.length;
    const cert = DATA.certificates[currentCertIdx];
    certModalTitle.textContent = cert.title;
    certModalImg.src = cert.image;
    certModalImg.alt = `${cert.title} Certificate`;
    certModalMeta.textContent = `${cert.issuer} · ${cert.date} · ID: ${cert.credentialId}`;
    certModalRaw.href = cert.image;
    if (cert.verifyUrl) {
      certModalVerify.href = cert.verifyUrl;
      certModalVerify.hidden = false;
    } else {
      certModalVerify.hidden = true;
    }
    certModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  document.addEventListener("click", (e) => {
    const certTrigger = e.target.closest("[data-open-cert]");
    if (certTrigger) {
      const id = certTrigger.getAttribute("data-open-cert");
      const idx = DATA.certificates.findIndex((c) => c.id === id);
      if (idx !== -1) openCertByIndex(idx);
    }
  });

  document.getElementById("cert-prev-btn")?.addEventListener("click", () => openCertByIndex(currentCertIdx - 1));
  document.getElementById("cert-next-btn")?.addEventListener("click", () => openCertByIndex(currentCertIdx + 1));

  /* --------------------------------------------------------------------------
     10. DUAL TECH RIBBONS, SKILL TELEMETRY BARS & AUTONOMOUS NEURAL PULSE
  -------------------------------------------------------------------------- */
  const row1Items = [
    "LangGraph Agents", "Splunk SIEM", "Neo4j Cypher", "FastAPI", "VirusTotal v3",
    "AbuseIPDB", "MITRE ATT&CK", "TensorFlow.js", "face-api.js EAR", "ChromaDB",
    "Active Directory", "Penetration Testing"
  ];
  const row2Items = [
    "Next.js", "TypeScript", "Python", "React 19", "Node.js & Express",
    "PostgreSQL", "Docker Compose", "Redis", "Prisma ORM", "JWT + Salted bcrypt",
    "Helmet Strict CSP", "Gemini & OpenAI APIs"
  ];

  const ribbon1 = document.getElementById("ribbon-row-1");
  const ribbon2 = document.getElementById("ribbon-row-2");
  if (ribbon1) {
    ribbon1.innerHTML = [...row1Items, ...row1Items]
      .map((t) => `<span class="ribbon-pill"><span></span>${t}</span>`)
      .join("");
  }
  if (ribbon2) {
    ribbon2.innerHTML = [...row2Items, ...row2Items]
      .map((t) => `<span class="ribbon-pill"><span style="background:var(--sky)"></span>${t}</span>`)
      .join("");
  }

  const gdevList = document.getElementById("gdev-badges-list");
  if (gdevList) {
    gdevList.innerHTML = DATA.googleDevBadges
      .map(
        (b) => `
        <span class="gdev-badge">
          <span class="gdev-badge__dot"></span>
          <span>${b.name}</span>
          <span class="mono" style="font-size:0.68rem;color:var(--ink-muted)">${b.date}</span>
        </span>`
      )
      .join("");
  }

  const extraCreds = document.getElementById("extra-creds-list");
  if (extraCreds) {
    extraCreds.innerHTML = DATA.additionalCredentials.map((item) => `<li>${item}</li>`).join("");
  }

  const domainScores = [96, 93, 95, 94, 92, 91];
  const arsenalGrid = document.getElementById("arsenal-grid");
  if (arsenalGrid) {
    arsenalGrid.innerHTML = DATA.skillGroups
      .map((g, idx) => {
        const pct = domainScores[idx] || 92;
        return `
        <article class="card-beam arsenal-cell reveal" style="--stagger:${(idx % 3) * 70}ms">
          <div class="arsenal-cell__top">
            <span class="arsenal-cell__num">DOMAIN // 0${idx + 1}</span>
            <span class="arsenal-cell__pct">${pct}%</span>
          </div>
          <h3 class="arsenal-cell__title">${g.title}</h3>
          <div class="arsenal-cell__sub">${g.sub}</div>
          <div class="arsenal-bar" aria-hidden="true">
            <div class="arsenal-bar__fill" style="width:${pct}%"></div>
          </div>
          <div class="arsenal-tags">
            ${g.tags.map((t) => `<span class="arsenal-tag">${t}</span>`).join("")}
          </div>
        </article>`;
      })
      .join("");

    if (!prefersReducedMotion) {
      const allSkillTags = Array.from(arsenalGrid.querySelectorAll(".arsenal-tag"));
      if (allSkillTags.length) {
        let waveIdx = 0;
        setInterval(() => {
          allSkillTags.forEach((t) => t.classList.remove("is-pulsing"));
          allSkillTags[waveIdx % allSkillTags.length]?.classList.add("is-pulsing");
          allSkillTags[(waveIdx + 12) % allSkillTags.length]?.classList.add("is-pulsing");
          waveIdx++;
        }, 480);
      }
    }
  }

  const expList = document.getElementById("experience-cards");
  if (expList) {
    expList.innerHTML = DATA.experience
      .map(
        (item) => `
        <article class="card-beam exp-card reveal">
          <span class="exp-card__dot" aria-hidden="true"></span>
          <span class="exp-card__period">${item.period}</span>
          <h3 class="exp-card__role">${item.role}</h3>
          <div class="exp-card__org">${item.org}</div>
          <ul class="clean-list">
            ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     11. COMMAND PALETTE (⌘K / Ctrl+K) & CONTACT DISPATCH
  -------------------------------------------------------------------------- */
  const cmdModal = document.getElementById("cmd-modal");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  const cmdTrigger = document.getElementById("cmd-trigger");

  const commandActions = [
    { label: "Download Official Resume / CV (PDF)", cat: "Resume", run: () => window.open(DATA.profile.cvPath, "_blank") },
    { label: "Copy Email (saimmalik4728@gmail.com)", cat: "Contact", run: () => copyText(DATA.profile.email, "Email") },
    { label: "Copy Phone / WhatsApp (+92 328 7617476)", cat: "Contact", run: () => copyText(DATA.profile.phone, "Phone") },
    { label: "Switch Midnight Dark / Executive Light Theme", cat: "Theme", run: () => themeBtn && themeBtn.click() },
    ...DATA.platforms.map((p) => ({
      label: `Open ${p.name} (${p.handle})`,
      cat: "Profile",
      run: () => window.open(p.url, "_blank", "noopener")
    })),
    ...DATA.projects.map((p) => ({
      label: `Project: ${p.title}`,
      cat: "Case Study",
      run: () => openProjectModal(p.id)
    })),
    ...DATA.certificates.map((c, idx) => ({
      label: `Credential: ${c.title}`,
      cat: c.issuer,
      run: () => openCertByIndex(idx)
    }))
  ];

  let filteredCmds = commandActions;
  let selectedCmdIdx = 0;

  function renderCmdList() {
    if (!cmdList) return;
    if (!filteredCmds.length) {
      cmdList.innerHTML = `<div style="padding:18px;text-align:center;color:var(--ink-muted);font-size:0.85rem">No matching items found.</div>`;
      return;
    }
    cmdList.innerHTML = filteredCmds
      .map(
        (item, idx) => `
        <button type="button" class="cmd-item ${idx === selectedCmdIdx ? "is-selected" : ""}" data-cmd-idx="${idx}">
          <span>${item.label}</span>
          <span class="cmd-item__cat">${item.cat}</span>
        </button>`
      )
      .join("");
  }

  function openCmdModal() {
    if (!cmdModal) return;
    cmdModal.hidden = false;
    document.body.style.overflow = "hidden";
    cmdInput.value = "";
    filteredCmds = commandActions;
    selectedCmdIdx = 0;
    renderCmdList();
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
    filteredCmds = commandActions.filter(
      (item) => item.label.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q)
    );
    selectedCmdIdx = 0;
    renderCmdList();
  });

  cmdList?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const item = filteredCmds[Number(btn.getAttribute("data-cmd-idx"))];
    closeAllModals();
    if (item) item.run();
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
    if (cmdModal && !cmdModal.hidden && filteredCmds.length) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx + 1) % filteredCmds.length;
        renderCmdList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedCmdIdx = (selectedCmdIdx - 1 + filteredCmds.length) % filteredCmds.length;
        renderCmdList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const chosen = filteredCmds[selectedCmdIdx];
        closeAllModals();
        if (chosen) chosen.run();
      }
    }
  });

  const quickForm = document.getElementById("quick-contact-form");
  const whatsappBtn = document.getElementById("send-whatsapp-btn");

  function getFormPayload() {
    const name = (document.getElementById("cf-name")?.value || "").trim() || "Hiring Lead";
    const subject = (document.getElementById("cf-topic")?.value || "SOC / AI Security Role").trim();
    const body =
      (document.getElementById("cf-message")?.value || "").trim() ||
      "Hi Muhammad Ali Saim, I reviewed your portfolio and would like to discuss an opportunity.";
    return { name, subject, body };
  }

  quickForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, subject, body } = getFormPayload();
    window.location.href = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject} — ${name}`
    )}&body=${encodeURIComponent(`${body}\n\n— ${name}`)}`;
    showToast("Opening email client...");
  });

  whatsappBtn?.addEventListener("click", () => {
    const { name, subject, body } = getFormPayload();
    const text = encodeURIComponent(`Assalam-o-Alaikum Muhammad Ali Saim,\nTopic: ${subject}\nFrom: ${name}\n\n${body}`);
    window.open(`https://wa.me/${DATA.profile.whatsapp}?text=${text}`, "_blank", "noopener");
  });

  /* --------------------------------------------------------------------------
     12. 3D WORD-UNFOLD + LASER UNDERLINES + CIPHER DECODE ON SCROLL
  -------------------------------------------------------------------------- */
  const CIPHER = "01X#/_ABCDEF";
  function decodeElementText(el) {
    if (!el || el.dataset.decoded) return;
    el.dataset.decoded = "1";
    const orig = el.textContent.trim();
    let iter = 0;
    const iv = setInterval(() => {
      el.textContent = orig
        .split("")
        .map((c, idx) => {
          if (c === " ") return " ";
          if (idx < iter) return orig[idx];
          return CIPHER[Math.floor(Math.random() * CIPHER.length)];
        })
        .join("");
      iter += 0.8;
      if (iter >= orig.length) {
        el.textContent = orig;
        clearInterval(iv);
      }
    }, 24);
  }

  if (!prefersReducedMotion) {
    document.querySelectorAll(".sec-title").forEach((h2) => {
      const words = h2.textContent.trim().split(/\s+/);
      h2.innerHTML = words
        .map((w, i) => `<span class="word-unfold" style="--wd:${i * 55}ms">${w}</span>`)
        .join(" ");
      const laser = document.createElement("span");
      laser.className = "sec-laser-line";
      laser.setAttribute("aria-hidden", "true");
      h2.insertAdjacentElement("afterend", laser);
    });
  }

  attachMagnetic(".btn, .social-chip, .icon-btn", 0.22);
  attach3DTilt("#portrait-card", 7);
  attach3DTilt(".work-card, .cert-card, .ctf-card", 4.2);

  const countEls = document.querySelectorAll("[data-count]");
  if (countEls.length) {
    const cObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          obs.unobserve(el);
          const target = Number(el.getAttribute("data-count"));
          const prefix = el.getAttribute("data-prefix") || "";
          const suffix = el.getAttribute("data-suffix") || "";
          if (prefersReducedMotion) {
            el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
            return;
          }
          const dur = 1200;
          const start = performance.now();
          const frame = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = `${prefix}${Math.round(target * eased).toLocaleString()}${suffix}`;
            if (p < 1) requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
        });
      },
      { threshold: 0.3 }
    );
    countEls.forEach((el) => cObs.observe(el));
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && !prefersReducedMotion) {
    const rObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const eb = entry.target.querySelector(".eyebrow");
            if (eb) decodeElementText(eb);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 60px 0px" }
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
  // Live Pakistan Standard Time (PKT UTC+5) Telemetry Clock
  const clockEl = document.getElementById("live-pkt-clock");
  if (clockEl) {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
        clockEl.textContent = `PKT ${formatted} LIVE`;
      } catch (_) {
        clockEl.textContent = "PKT UTC+5 LIVE";
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }
})();
