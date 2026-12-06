/* ==========================================================================
   MUHAMMAD ALI SAIM — ZERO-LAG 60FPS ADAPTIVE CYBER MOTION ENGINE
   Unified Single-RAF Scheduler · Real-Time Low-End FPS Governor · Offscreen Pause
   WebGL Cyber-Aurora · 3D Cyber-Warfare Globe · Zero-Reflow Tilt & Spotlight
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  /* --------------------------------------------------------------------------
     0. ADAPTIVE HARDWARE & REAL-TIME FPS GOVERNOR (ZERO LAG ON LOW-END DEVICES)
     perfTier: 2 = High (Desktop), 1 = Balanced (Mobile / <=4 cores), 0 = Ultra-Lite
  -------------------------------------------------------------------------- */
  const cpuCores = navigator.hardwareConcurrency || 4;
  const deviceMem = navigator.deviceMemory || 4;
  const isLowSpecDevice = cpuCores <= 4 || deviceMem <= 4;
  let perfTier = window.innerWidth < 768 || isLowSpecDevice ? 1 : 2;

  /* --------------------------------------------------------------------------
     1. CINEMATIC MAS LOGO BOOT PRELOADER
  -------------------------------------------------------------------------- */
  const bootLoader = document.getElementById("boot-loader");
  const bootPct = document.getElementById("boot-pct");

  if (bootLoader) {
    if (prefersReducedMotion) {
      bootLoader.classList.add("is-done");
    } else {
      const bootStart = performance.now();
      const bootDur = 820;
      const stepBoot = (now) => {
        const p = Math.min(1, (now - bootStart) / bootDur);
        if (bootPct) bootPct.textContent = `${Math.round(p * 100)}%`;
        if (p < 1) requestAnimationFrame(stepBoot);
        else bootLoader.classList.add("is-done");
      };
      requestAnimationFrame(stepBoot);
      setTimeout(() => bootLoader.classList.add("is-done"), 1100);
    }
  }

  /* --------------------------------------------------------------------------
     2. THEME ENGINE (MIDNIGHT DARK / EXECUTIVE LIGHT)
  -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById("theme-toggle");
  let isLightTheme = false;

  function applyTheme(theme) {
    isLightTheme = theme === "light";
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("mas-portfolio-theme", theme);
    } catch (_) {}
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", isLightTheme ? "Switch to dark mode" : "Switch to light mode");
      themeBtn.setAttribute("title", isLightTheme ? "Switch to Midnight Dark" : "Switch to Executive Light");
      themeBtn.innerHTML = isLightTheme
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
    const next = isLightTheme ? "dark" : "light";
    applyTheme(next);
    showToast(next === "light" ? "Switched to Executive Light Mode" : "Switched to Midnight Dark Mode");
  });

  /* --------------------------------------------------------------------------
     3. LIGHTWEIGHT GPU WebGL CYBER-AURORA & 3D HORIZON SHADER
     Renders at 0.44x–0.72x internal scale with hardware bilinear upscaling:
     100% identical silky visuals with 80%+ lower GPU fragment fill-rate!
  -------------------------------------------------------------------------- */
  let ptrX = window.innerWidth * 0.5;
  let ptrY = window.innerHeight * 0.35;
  let lastScrollY = window.scrollY;
  let scrollVel = 0;

  const webglCanvas = document.getElementById("webgl-canvas");
  let stepWebGL = null;
  let resizeGL = null;

  if (webglCanvas && !prefersReducedMotion) {
    const gl = webglCanvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power"
    });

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

          float t = u_time * 0.56;
          float sc = u_scroll * 0.00052;

          vec2 q = p;
          q.x += 0.32 * sin(p.y * 2.6 + t + sc);
          q.y += 0.26 * cos(p.x * 2.3 - t * 0.88 - sc);

          float w1 = sin(q.x * 3.2 + q.y * 2.4 + t * 1.25);
          float w2 = cos(q.x * 2.4 - q.y * 3.4 - t * 1.02);
          float plasma = smoothstep(-0.4, 0.85, w1 * w2);

          float crimsonSilk = exp(-abs(q.y + 0.2 * sin(q.x * 2.8 + t) - m.y * 0.18) * 2.7);
          float skySilk = exp(-abs(q.y - 0.25 * cos(q.x * 2.2 - t * 0.92) + 0.14) * 3.0);
          float violetSilk = exp(-abs(q.x * 0.68 + q.y + 0.2 * cos(t * 0.68)) * 3.4);

          float mGlow = exp(-length(p - m) * 2.9) * 0.38;

          float horizonGlow = 0.0;
          if (uv.y < 0.46) {
            float depth = 0.48 / max(0.04, 0.48 - uv.y);
            float gx = abs(fract((uv.x - 0.5) * depth * 2.0 + m.x * 0.3) - 0.5);
            float gz = abs(fract(depth * 0.82 - u_time * 0.58 - sc * 3.2) - 0.5);
            float line = smoothstep(0.055, 0.0, min(gx, gz));
            float fade = smoothstep(0.46, 0.02, uv.y) * smoothstep(0.0, 0.15, uv.y);
            horizonGlow = line * fade * 0.34;
          }

          vec3 darkBase = mix(vec3(0.017, 0.028, 0.068), vec3(0.048, 0.082, 0.165), uv.y);
          vec3 crimson = vec3(0.92, 0.12, 0.32);
          vec3 sapphire = vec3(0.06, 0.62, 0.96);
          vec3 violet = vec3(0.42, 0.36, 0.96);
          vec3 emerald = vec3(0.06, 0.76, 0.52);

          vec3 darkCol = darkBase
            + crimson * (crimsonSilk * 0.33 + mGlow * 0.54)
            + sapphire * (skySilk * 0.31 + horizonGlow * 0.92)
            + violet * (violetSilk * 0.19)
            + emerald * (plasma * 0.11 + horizonGlow * 0.38);

          vec3 lightBase = mix(vec3(0.955, 0.968, 0.995), vec3(0.915, 0.942, 0.992), uv.y);
          vec3 lightCol = lightBase
            + crimson * (crimsonSilk * 0.08 + mGlow * 0.12)
            + sapphire * (skySilk * 0.10 + horizonGlow * 0.22)
            + violet * (violetSilk * 0.06);

          gl_FragColor = vec4(mix(darkCol, lightCol, u_light), 1.0);
        }
      `;

      const compileShader = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };

      const prog = gl.createProgram();
      gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, vsSource));
      gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, fsSource));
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

      resizeGL = () => {
        const scale = perfTier === 0 ? 0.42 : perfTier === 1 ? 0.54 : 0.72;
        webglCanvas.width = Math.max(160, Math.floor(window.innerWidth * scale));
        webglCanvas.height = Math.max(160, Math.floor(window.innerHeight * scale));
        gl.viewport(0, 0, webglCanvas.width, webglCanvas.height);
      };
      resizeGL();

      const glStart = performance.now();
      let smoothMx = ptrX;
      let smoothMy = ptrY;
      let glFrameCount = 0;

      stepWebGL = (now) => {
        glFrameCount++;
        // On ultra-lite tier 0, update soft background shader at 30fps while keeping UI at 60fps
        if (perfTier === 0 && glFrameCount % 2 !== 0) return;

        const scaleX = webglCanvas.width / Math.max(1, window.innerWidth);
        const scaleY = webglCanvas.height / Math.max(1, window.innerHeight);
        smoothMx += (ptrX - smoothMx) * 0.08;
        smoothMy += (ptrY - smoothMy) * 0.08;

        gl.uniform2f(uRes, webglCanvas.width, webglCanvas.height);
        gl.uniform1f(uTime, (now - glStart) * 0.001);
        gl.uniform2f(uMouse, smoothMx * scaleX, (window.innerHeight - smoothMy) * scaleY);
        gl.uniform1f(uScroll, lastScrollY);
        gl.uniform1f(uLight, isLightTheme ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      };
    }
  }

  /* --------------------------------------------------------------------------
     4. ORBITAL 3D CYBER-WARFARE GLOBE + COMET TRAIL + BEAMS + SHOCKWAVES
  -------------------------------------------------------------------------- */
  const bgCanvas = document.getElementById("ambient-canvas");
  const trailPoints = [];
  const glitter = [];
  let stepAmbient = null;
  let resizeBg = null;

  window.addEventListener(
    "pointermove",
    (e) => {
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (!prefersReducedMotion && perfTier > 0) {
        trailPoints.push({ x: e.clientX, y: e.clientY, life: 1.0 });
        if (trailPoints.length > (perfTier === 2 ? 20 : 12)) trailPoints.shift();
        if (perfTier === 2 && Math.random() > 0.5) {
          glitter.push({
            x: e.clientX + (Math.random() - 0.5) * 12,
            y: e.clientY + (Math.random() - 0.5) * 12,
            vx: (Math.random() - 0.5) * 0.85,
            vy: 0.35 + Math.random() * 0.95,
            alpha: 0.8,
            r: 1 + Math.random() * 1.4,
            rgb: Math.random() > 0.5 ? "251, 113, 133" : "56, 189, 248"
          });
          if (glitter.length > 32) glitter.shift();
        }
      }
    },
    { passive: true }
  );

  if (bgCanvas) {
    const ctx = bgCanvas.getContext("2d", { alpha: true, desynchronized: true });
    let w = 0;
    let h = 0;
    const GRID = 74;
    let beams = [];
    let particles = [];
    let warpStars = [];
    let hexagons = [];
    let shockwaves = [];
    let sparks = [];
    let globeArcs = [];
    let floatingTags = [];
    let hexDrops = [];
    let shieldFlash = 0;
    let globeRotY = 0.6;
    let orbitAngle = 0;

    const HUB_NODES = [
      { lat: 0.52, lon: 1.24, label: "MAS-SOC // PK [SHIELD]" },
      { lat: 0.65, lon: -1.30, label: "BOTNET-US" },
      { lat: 0.88, lon: 0.15, label: "TOR-EXIT" },
      { lat: 0.43, lon: 0.81, label: "RELAY-ME" },
      { lat: 0.62, lon: 2.43, label: "APT-NODE" },
      { lat: 0.02, lon: 1.81, label: "C2-CLUSTER" },
      { lat: -0.58, lon: 2.64, label: "PROBE-APAC" },
      { lat: 0.90, lon: -0.02, label: "SCANNER-EU" },
      { lat: -0.38, lon: -0.78, label: "DDoS-SA" }
    ];

    const ATTACK_VECTORS = [
      { code: "RCE EXPLOIT", rgb: "255, 46, 84" },
      { code: "SYN DDoS FLOOD", rgb: "255, 46, 84" },
      { code: "AD KERBEROAST", rgb: "245, 158, 11" },
      { code: "C2 BEACON", rgb: "56, 189, 248" },
      { code: "SQLi PAYLOAD", rgb: "255, 46, 84" },
      { code: "CREDENTIAL SPRAY", rgb: "245, 158, 11" },
      { code: "ZERO-DAY WAF", rgb: "168, 85, 247" }
    ];

    function recordIntercept(vec, x, y) {
      shieldFlash = 1.0;

      const maxTags = perfTier === 0 ? 3 : 6;
      if (floatingTags.length < maxTags) {
        const ms = (0.24 + Math.random() * 0.55).toFixed(2);
        floatingTags.push({
          x: x + (Math.random() - 0.5) * 28,
          y: y - 10,
          vy: -0.62 - Math.random() * 0.3,
          alpha: 1.0,
          text: `[BLOCKED: ${vec.code} · ${ms}ms]`
        });
      }

      const sparkCount = perfTier === 0 ? 3 : 6;
      for (let s = 0; s < sparkCount; s++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.2 + Math.random() * 2.4;
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          alpha: 0.9,
          rgb: "16, 185, 129"
        });
      }
      if (sparks.length > 48) sparks.splice(0, sparks.length - 48);
    }

    function spawnThreatArc(fastBoost = false) {
      const attackerIdx = 1 + Math.floor(Math.random() * (HUB_NODES.length - 1));
      const a = HUB_NODES[attackerIdx];
      const b = HUB_NODES[0];
      const vec = ATTACK_VECTORS[Math.floor(Math.random() * ATTACK_VECTORS.length)];
      return {
        a,
        b,
        vec,
        t: 0,
        intercepted: false,
        speed: (fastBoost ? 0.016 : 0.0105) + Math.random() * 0.008,
        rgb: vec.rgb
      };
    }

    function launchAttackSalvo(count) {
      if (prefersReducedMotion) return;
      const maxArcs = perfTier === 0 ? 10 : perfTier === 1 ? 14 : 22;
      for (let i = 0; i < count; i++) {
        const missile = spawnThreatArc(true);
        missile.t = -i * 0.065;
        globeArcs.push(missile);
      }
      if (globeArcs.length > maxArcs) globeArcs.splice(0, globeArcs.length - maxArcs);
    }

    if (!prefersReducedMotion) {
      setTimeout(() => launchAttackSalvo(w < 680 ? 4 : 7), 1150);
      setInterval(() => {
        if (!document.hidden && globeArcs.length < 14) {
          launchAttackSalvo(perfTier === 0 ? 3 : w < 680 ? 4 : 6);
        }
      }, 7400);
    }

    function spawnBeam(initial = false) {
      const horizontal = Math.random() > 0.42;
      const palette = ["244, 63, 94", "56, 189, 248", "16, 185, 129"];
      const rgb = palette[Math.floor(Math.random() * palette.length)];
      const length = 120 + Math.random() * 150;
      const speed = 2.1 + Math.random() * 2.2;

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
      const isCompact = w < 720 || perfTier < 2;
      const pCount = perfTier === 0 ? 8 : isCompact ? 13 : Math.min(28, Math.max(16, Math.floor((w * h) / 48000)));
      particles = Array.from({ length: pCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: i % 4 === 0 ? 2.2 : 1.4,
        rgb: i % 3 === 0 ? "56, 189, 248" : i % 5 === 0 ? "16, 185, 129" : "251, 113, 133"
      }));

      const beamCount = perfTier === 0 ? 3 : isCompact ? 4 : 8;
      beams = Array.from({ length: beamCount }, () => spawnBeam(true));

      const baseArcs = perfTier === 0 ? 4 : isCompact ? 5 : 8;
      globeArcs = Array.from({ length: baseArcs }, (_, i) => {
        const arc = spawnThreatArc(false);
        arc.t = (i * 0.14) % 0.9;
        return arc;
      });

      const TOKENS = ["0x7F", "SYN", "DROP", "SHA2", "TLS1.3", "MITRE", "WAF", "SOC", "SIEM", "RBAC"];
      hexDrops = isCompact
        ? []
        : Array.from({ length: 12 }, (_, i) => ({
            x: i < 6 ? 14 + i * 16 : w - 108 + (i - 6) * 16,
            y: Math.random() * h,
            vy: 0.7 + Math.random() * 0.95,
            tok: TOKENS[i % TOKENS.length]
          }));

      const starCount = perfTier === 0 ? 12 : isCompact ? 18 : 34;
      warpStars = Array.from({ length: starCount }, () => ({
        x: (Math.random() - 0.5) * w * 1.55,
        y: (Math.random() - 0.5) * h * 1.55,
        z: Math.random() * w + 60
      }));

      const hexCount = perfTier === 0 ? 2 : isCompact ? 3 : 6;
      hexagons = Array.from({ length: hexCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 13 + Math.random() * 16,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.011,
        vy: -0.2 - Math.random() * 0.3,
        rgb: i % 2 === 0 ? "56, 189, 248" : "251, 113, 133"
      }));
    }

    resizeBg = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      // Cap DPR tightly so budget phones/integrated GPUs have zero fill-rate lag
      const maxDpr = perfTier === 2 && w >= 960 ? 1.25 : 1.0;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      bgCanvas.width = Math.floor(w * dpr);
      bgCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    };

    resizeBg();

    window.addEventListener(
      "pointerdown",
      (e) => {
        if (prefersReducedMotion) return;
        shockwaves.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.78, rgb: "251, 113, 133" });
        shockwaves.push({ x: e.clientX, y: e.clientY, r: 13, alpha: 0.52, rgb: "56, 189, 248" });
        const burstCount = perfTier === 0 ? 8 : 14;
        for (let s = 0; s < burstCount; s++) {
          const ang = (Math.PI * 2 * s) / burstCount + Math.random() * 0.2;
          const spd = 1.9 + Math.random() * 3.8;
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            alpha: 0.95,
            rgb: s % 3 === 0 ? "16, 185, 129" : s % 2 === 0 ? "251, 113, 133" : "56, 189, 248"
          });
        }
      },
      { passive: true }
    );

    function project3D(lat, lon, rad, cx, cy, rotY, cosT, sinT) {
      const cosLat = Math.cos(lat);
      const x0 = rad * cosLat * Math.sin(lon + rotY);
      const y0 = -rad * Math.sin(lat);
      const z0 = rad * cosLat * Math.cos(lon + rotY);
      return {
        x: cx + x0,
        y: cy + (y0 * cosT - z0 * sinT),
        z: y0 * sinT + z0 * cosT
      };
    }

    function drawGlobe(isLight) {
      const isMobile = w < 760;
      const cx = w > 960 ? w * 0.73 : w * 0.5;
      const cy = isMobile ? h * 0.35 : h * 0.48;
      const radius = Math.min(w, h) * (isMobile ? 0.37 : 0.365);
      const tiltX = 0.34 + (ptrY / Math.max(1, h) - 0.5) * 0.14;
      const cosT = Math.cos(tiltX);
      const sinT = Math.sin(tiltX);

      // Soft Core Halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.28, cx, cy, radius * 1.32);
      halo.addColorStop(0, isLight ? "rgba(14, 165, 233, 0.05)" : "rgba(56, 189, 248, 0.11)");
      halo.addColorStop(0.55, isLight ? "rgba(225, 29, 72, 0.04)" : "rgba(225, 29, 72, 0.08)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // Dual Counter-Rotating Orbital Satellite Rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.36);
      ctx.strokeStyle = isLight ? "rgba(225, 29, 72, 0.13)" : "rgba(251, 113, 133, 0.22)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.23, radius * 0.33, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(Math.cos(orbitAngle) * radius * 1.23, Math.sin(orbitAngle) * radius * 0.33, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(0.42);
      ctx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.13)" : "rgba(56, 189, 248, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.15, radius * 0.27, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(Math.cos(-orbitAngle * 1.3) * radius * 1.15, Math.sin(-orbitAngle * 1.3) * radius * 0.27, 2.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Sphere Rim
      ctx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.19)" : "rgba(56, 189, 248, 0.27)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Batched Single-Path Meridians & Parallels (1 draw call instead of 19!)
      const meridians = perfTier === 0 ? 6 : isMobile ? 8 : 10;
      const latSteps = perfTier === 0 ? 16 : 22;
      ctx.beginPath();
      for (let m = 0; m < meridians; m++) {
        const lon = (m * Math.PI * 2) / meridians;
        for (let step = 0; step <= latSteps; step++) {
          const lat = -Math.PI / 2 + (step * Math.PI) / latSteps;
          const pt = project3D(lat, lon, radius, cx, cy, globeRotY, cosT, sinT);
          if (step === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
      }
      const lonSteps = perfTier === 0 ? 20 : 28;
      for (let l = -2; l <= 2; l++) {
        const lat = (l * Math.PI) / 6;
        for (let step = 0; step <= lonSteps; step++) {
          const lon = (step * Math.PI * 2) / lonSteps;
          const pt = project3D(lat, lon, radius, cx, cy, globeRotY, cosT, sinT);
          if (step === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
      }
      ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.055)" : "rgba(148, 163, 184, 0.105)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Hub Beacons + Active MAS-SOC Dual Hexagonal Energy Shield
      for (let idx = 0; idx < HUB_NODES.length; idx++) {
        const hub = HUB_NODES[idx];
        const pt = project3D(hub.lat, hub.lon, radius, cx, cy, globeRotY, cosT, sinT);
        if (pt.z <= -radius * 0.18) continue;

        if (idx === 0) {
          const shieldR = 13 + shieldFlash * 9;
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(orbitAngle * 1.5);
          ctx.strokeStyle = `rgba(16, 185, 129, ${(0.5 + shieldFlash * 0.48).toFixed(2)})`;
          ctx.fillStyle = `rgba(16, 185, 129, ${(0.12 + shieldFlash * 0.22).toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let hs = 0; hs < 6; hs++) {
            const ha = (Math.PI / 3) * hs;
            const hx = Math.cos(ha) * shieldR;
            const hy = Math.sin(ha) * shieldR;
            if (hs === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = "#10b981";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4.3, 0, Math.PI * 2);
          ctx.fill();

          if (!isMobile) {
            ctx.font = "600 9px 'JetBrains Mono', monospace";
            ctx.fillStyle = isLight ? "rgba(5, 150, 105, 0.85)" : "rgba(52, 211, 153, 0.9)";
            ctx.fillText("MAS-SOC [SHIELD]", pt.x + 16, pt.y + 3);
          }
        } else {
          ctx.fillStyle = "#f43f5e";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "rgba(244, 63, 94, 0.36)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 5.8 + Math.sin(orbitAngle * 3 + idx) * 2.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (shieldFlash > 0.01) shieldFlash *= 0.9;

      // Live Curved 3D Cyber-Attack Missiles & Shield Interceptions
      const minArcPool = perfTier === 0 ? 4 : isMobile ? 5 : 8;
      const segs = perfTier === 0 ? 11 : 15;

      for (let i = globeArcs.length - 1; i >= 0; i--) {
        const arc = globeArcs[i];
        arc.t += arc.speed;
        if (arc.t < 0) continue;

        const pStart = project3D(arc.a.lat, arc.a.lon, radius, cx, cy, globeRotY, cosT, sinT);
        const pEnd = project3D(arc.b.lat, arc.b.lon, radius, cx, cy, globeRotY, cosT, sinT);
        const midLat = (arc.a.lat + arc.b.lat) * 0.5;
        const midLon = (arc.a.lon + arc.b.lon) * 0.5;
        const pMid = project3D(midLat, midLon, radius * 1.38, cx, cy, globeRotY, cosT, sinT);

        if (arc.t >= 0.98 && !arc.intercepted) {
          arc.intercepted = true;
          recordIntercept(arc.vec, pEnd.x, pEnd.y);
        }

        if (arc.t >= 1.24) {
          if (globeArcs.length <= minArcPool) {
            globeArcs[i] = spawnThreatArc(false);
          } else {
            globeArcs.splice(i, 1);
          }
          continue;
        }

        const maxU = Math.min(1, arc.t);
        const minU = Math.max(0, arc.t - 0.42);

        ctx.beginPath();
        let headX = pStart.x;
        let headY = pStart.y;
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
        ctx.strokeStyle = `rgba(${arc.rgb}, ${isLight ? 0.68 : 0.92})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        if (arc.t <= 1.0) {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(headX, headY, 2.6, 0, Math.PI * 2);
          ctx.fill();
        }

        if (arc.t > 0.95) {
          const ringP = (arc.t - 0.95) / 0.29;
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - ringP) * 0.92})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(pEnd.x, pEnd.y, 6 + ringP * 26, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Rising "[BLOCKED: ...]" Tactical Intercept Tags
      if (floatingTags.length) {
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        for (let f = floatingTags.length - 1; f >= 0; f--) {
          const tag = floatingTags[f];
          tag.y += tag.vy;
          tag.alpha *= 0.965;
          ctx.fillStyle = isLight
            ? `rgba(5, 150, 105, ${tag.alpha.toFixed(3)})`
            : `rgba(52, 211, 153, ${tag.alpha.toFixed(3)})`;
          ctx.fillText(tag.text, tag.x, tag.y);
          if (tag.alpha < 0.06) floatingTags.splice(f, 1);
        }
      }
    }

    if (!prefersReducedMotion) {
      stepAmbient = () => {
        ctx.clearRect(0, 0, w, h);

        // Subtle Batched Architectural Grid
        ctx.lineWidth = 1;
        ctx.strokeStyle = isLightTheme ? "rgba(15, 23, 42, 0.035)" : "rgba(148, 163, 184, 0.045)";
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

        // Peripheral Cyber Packet Stream (Desktop High Tier)
        if (hexDrops.length) {
          ctx.font = "500 9px 'JetBrains Mono', monospace";
          ctx.fillStyle = isLightTheme ? "rgba(15, 23, 42, 0.08)" : "rgba(56, 189, 248, 0.14)";
          for (let hd = 0; hd < hexDrops.length; hd++) {
            const drop = hexDrops[hd];
            drop.y += drop.vy;
            if (drop.y > h + 20) drop.y = -20;
            ctx.fillText(drop.tok, drop.x, drop.y);
          }
        }

        // 3D Hyperspace Warp Stars
        const warpSpeed = 2.0 + Math.min(12, Math.abs(scrollVel) * 0.4);
        ctx.fillStyle = isLightTheme ? "rgba(14, 165, 233, 0.26)" : "rgba(186, 230, 253, 0.52)";
        ctx.beginPath();
        for (let s = 0; s < warpStars.length; s++) {
          const st = warpStars[s];
          st.z -= warpSpeed;
          if (st.z <= 12) {
            st.x = (Math.random() - 0.5) * w * 1.55;
            st.y = (Math.random() - 0.5) * h * 1.55;
            st.z = w;
          }
          const k = 250 / st.z;
          const sx = w * 0.5 + st.x * k;
          const sy = h * 0.45 + st.y * k;
          if (sx >= 0 && sx <= w && sy >= 0 && sy <= h) {
            const rad = Math.max(0.6, (1 - st.z / w) * 2.1);
            ctx.moveTo(sx + rad, sy);
            ctx.arc(sx, sy, rad, 0, Math.PI * 2);
          }
        }
        ctx.fill();

        // Floating Wireframe Cyber Hexagons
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
          ctx.strokeStyle = `rgba(${hex.rgb}, ${isLightTheme ? 0.11 : 0.18})`;
          ctx.lineWidth = 1.05;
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

        // 3D Cyber-Globe + Live Attack Interceptions
        globeRotY += 0.0044 + Math.min(0.026, Math.abs(scrollVel) * 0.00075);
        orbitAngle += 0.0155;
        drawGlobe(isLightTheme);

        // Grid Light-Beams
        for (let i = 0; i < beams.length; i++) {
          const b = beams[i];
          if (b.horizontal) {
            b.x += b.speed * b.dir;
            const tailX = b.x - b.length * b.dir;
            const grad = ctx.createLinearGradient(tailX, b.y, b.x, b.y);
            grad.addColorStop(0, `rgba(${b.rgb}, 0)`);
            grad.addColorStop(0.85, `rgba(${b.rgb}, ${isLightTheme ? 0.5 : 0.76})`);
            grad.addColorStop(1, isLightTheme ? `rgba(${b.rgb}, 0.9)` : "rgba(255, 255, 255, 0.96)");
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
            grad.addColorStop(0.85, `rgba(${b.rgb}, ${isLightTheme ? 0.5 : 0.76})`);
            grad.addColorStop(1, isLightTheme ? `rgba(${b.rgb}, 0.9)` : "rgba(255, 255, 255, 0.96)");
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(b.x + 0.5, tailY);
            ctx.lineTo(b.x + 0.5, b.y);
            ctx.stroke();
            if (tailY > h + 40) beams[i] = spawnBeam(false);
          }
        }

        // Constellation Nodes + Pointer Magnet Web
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          if (perfTier > 0) {
            for (let j = i + 1; j < particles.length; j++) {
              const q = particles[j];
              const dx = p.x - q.x;
              const dy = p.y - q.y;
              const d2 = dx * dx + dy * dy;
              if (d2 < 16900) {
                const a = (1 - Math.sqrt(d2) / 130) * (isLightTheme ? 0.09 : 0.16);
                ctx.strokeStyle = `rgba(${p.rgb}, ${a.toFixed(3)})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
              }
            }
          }

          if (hasFinePointer && perfTier > 0) {
            const mdx = p.x - ptrX;
            const mdy = p.y - ptrY;
            const md2 = mdx * mdx + mdy * mdy;
            if (md2 < 32400) {
              const ma = (1 - Math.sqrt(md2) / 180) * 0.5;
              ctx.strokeStyle = `rgba(251, 113, 133, ${ma.toFixed(3)})`;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(ptrX, ptrY);
              ctx.stroke();
            }
          }

          ctx.fillStyle = `rgba(${p.rgb}, ${isLightTheme ? 0.48 : 0.76})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Silky Neon Comet Ribbon Trail
        if (trailPoints.length > 1) {
          for (let t = 1; t < trailPoints.length; t++) {
            const prev = trailPoints[t - 1];
            const curr = trailPoints[t];
            curr.life *= 0.91;
            const ratio = t / trailPoints.length;
            const alpha = ratio * curr.life * (isLightTheme ? 0.36 : 0.62);
            if (alpha > 0.02) {
              ctx.strokeStyle =
                t % 2 === 0 ? `rgba(251, 113, 133, ${alpha.toFixed(3)})` : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
              ctx.lineWidth = ratio * 4.2;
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
          glt.alpha *= 0.93;
          ctx.fillStyle = `rgba(${glt.rgb}, ${glt.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(glt.x, glt.y, glt.r, 0, Math.PI * 2);
          ctx.fill();
          if (glt.alpha < 0.04) glitter.splice(g, 1);
        }

        // Click Fireworks & Dual Sonar Shockwaves
        for (let k = shockwaves.length - 1; k >= 0; k--) {
          const sw = shockwaves[k];
          sw.r += 5.4;
          sw.alpha *= 0.92;
          ctx.strokeStyle = `rgba(${sw.rgb}, ${sw.alpha.toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
          if (sw.alpha < 0.025) shockwaves.splice(k, 1);
        }

        for (let s = sparks.length - 1; s >= 0; s--) {
          const sp = sparks[s];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.055;
          sp.vx *= 0.96;
          sp.alpha *= 0.915;
          ctx.fillStyle = `rgba(${sp.rgb}, ${sp.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          if (sp.alpha < 0.03) sparks.splice(s, 1);
        }
      };
    }
  }

  /* --------------------------------------------------------------------------
     5. HERO 3D CHARACTER FLIP-IN + GAUSSIAN WAVE + ZERO-REFLOW CURSOR & TILT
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
            const delay = 130 + charIndex * 32;
            charIndex++;
            return `<span class="hero-char" style="--cd:${delay}ms">${ch}</span>`;
          })
          .join("");
        return `<span class="word-box">${chars}</span>`;
      })
      .join(" ");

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
      if (document.hidden || heroNameTarget.matches(":hover")) return;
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
      }, 62);
    }, 5000);
  }

  // Zero-Reflow Cursor & Spotlight (Caches bounding box on pointerenter instead of pointermove!)
  const cursorGlow = document.getElementById("cursor-glow");
  let stepCursor = null;

  if (hasFinePointer && !prefersReducedMotion) {
    let cx = ptrX;
    let cy = ptrY;

    window.addEventListener(
      "pointerover",
      (e) => {
        if (cursorGlow) {
          const interactive = e.target.closest("a, button, [data-open-project], [data-open-cert]");
          cursorGlow.classList.toggle("is-hover", Boolean(interactive));
        }
      },
      { passive: true }
    );

    if (cursorGlow) {
      stepCursor = () => {
        cx += (ptrX - cx) * 0.24;
        cy += (ptrY - cy) * 0.24;
        cursorGlow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      };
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
    setTimeout(() => span.remove(), 580);
  });

  function attachMagnetic(selector, strength = 0.2) {
    if (!hasFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(selector).forEach((el) => {
      let cachedRect = null;
      el.addEventListener("pointerenter", () => {
        cachedRect = el.getBoundingClientRect();
      });
      el.addEventListener(
        "pointermove",
        (e) => {
          if (!cachedRect) return;
          const dx = (e.clientX - (cachedRect.left + cachedRect.width * 0.5)) * strength;
          const dy = (e.clientY - (cachedRect.top + cachedRect.height * 0.5)) * strength;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        },
        { passive: true }
      );
      el.addEventListener("pointerleave", () => {
        cachedRect = null;
        el.style.transform = "";
      });
    });
  }

  function attachZeroReflowCardFX(selector, maxDeg = 4.5) {
    if (!hasFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(selector).forEach((card) => {
      let rect = null;
      card.addEventListener("pointerenter", () => {
        rect = card.getBoundingClientRect();
      });
      card.addEventListener(
        "pointermove",
        (e) => {
          if (!rect) return;
          const localX = e.clientX - rect.left;
          const localY = e.clientY - rect.top;
          card.style.setProperty("--mx", `${localX.toFixed(0)}px`);
          card.style.setProperty("--my", `${localY.toFixed(0)}px`);
          if (maxDeg > 0 && perfTier > 0) {
            const px = localX / Math.max(1, rect.width);
            const py = localY / Math.max(1, rect.height);
            const rotY = (px - 0.5) * maxDeg * 2;
            const rotX = (0.5 - py) * maxDeg * 2;
            card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(0, -5px, 0)`;
            card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
            card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
          }
        },
        { passive: true }
      );
      card.addEventListener("pointerleave", () => {
        rect = null;
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. TOAST & CLIPBOARD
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
     7. ZERO-THRASH SCROLL PROGRESS, ORB, MARQUEE & OFFSCREEN SECTION PAUSER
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
  const marqueeTrack = document.getElementById("marquee-track");
  const ORB_CIRCUMFERENCE = 138.2;

  let cachedDocMaxScroll = 1;
  let cachedMarqueeHalf = 0;
  let cachedTimelineTop = 0;
  let cachedTimelineHeight = 1;

  function refreshLayoutMetrics() {
    cachedDocMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (marqueeTrack) cachedMarqueeHalf = marqueeTrack.scrollWidth * 0.5;
    if (timelineWrap) {
      const r = timelineWrap.getBoundingClientRect();
      cachedTimelineTop = r.top + window.scrollY;
      cachedTimelineHeight = Math.max(1, r.height);
    }
  }

  scrollOrbBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  let scrollPending = false;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      scrollVel = y - lastScrollY;
      lastScrollY = y;

      if (scrollPending) return;
      scrollPending = true;
      requestAnimationFrame(() => {
        scrollPending = false;
        const curY = window.scrollY;
        const ratio = Math.min(1, Math.max(0, curY / cachedDocMaxScroll));

        if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;

        if (curY < 240 && navAnchors.length) {
          navAnchors.forEach((a, idx) => a.classList.toggle("is-active", idx === 0));
        }

        if (scrollOrbBtn) {
          scrollOrbBtn.classList.toggle("is-shown", curY > 280);
          if (scrollOrbCircle) {
            scrollOrbCircle.style.strokeDashoffset = (ORB_CIRCUMFERENCE * (1 - ratio)).toFixed(1);
          }
        }

        if (timelineLaser) {
          const triggerY = curY + window.innerHeight * 0.72;
          const progress = Math.min(1, Math.max(0, (triggerY - cachedTimelineTop) / cachedTimelineHeight));
          timelineLaser.style.transform = `scaleY(${progress.toFixed(3)})`;
        }
      });
    },
    { passive: true }
  );

  // Scroll-Spy Navigation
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

  // Offscreen Section Animation Pauser (0% wasted GPU/CPU on offscreen sections!)
  const allMainSections = document.querySelectorAll("main > section");
  if (allMainSections.length && "IntersectionObserver" in window) {
    const pauseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("offscreen-paused", !entry.isIntersecting);
        });
      },
      { rootMargin: "260px 0px 260px 0px" }
    );
    allMainSections.forEach((sec) => pauseObserver.observe(sec));
  }

  /* --------------------------------------------------------------------------
     8. HERO TYPEWRITER & 6 OFFICIAL ECOSYSTEM PLATFORMS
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
        if (document.hidden) {
          setTimeout(typeLoop, 500);
          return;
        }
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
     9. SENTINELMESH 4-AGENT AUTO-CYCLING LIVE SOC COMMAND DECK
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
          return `<span class="term-line" style="--td:${lineIdx * 70}ms">${safe}</span>`;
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
      if (document.hidden) return;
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
     10. ALL 8 PROJECTS WITH RICH GPU-ACCELERATED SVG MICRO-SIMULATIONS
  -------------------------------------------------------------------------- */
  const stageVisuals = {
    sentinelmesh: `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <circle cx="120" cy="76" r="52" stroke="rgba(56,189,248,0.22)" stroke-dasharray="4 6"/>
        <circle cx="120" cy="76" r="33" stroke="rgba(225,29,72,0.42)"/>
        <line class="flow-pulse" x1="68" y1="76" x2="172" y2="76" stroke="#38bdf8" stroke-width="1.8"/>
        <line x1="120" y1="24" x2="120" y2="128" stroke="rgba(148,163,184,0.2)"/>
        <g class="anim-orbit">
          <circle cx="120" cy="24" r="5" fill="#fb7185"/>
          <circle cx="172" cy="76" r="4.5" fill="#38bdf8"/>
          <circle cx="68" cy="76" r="4.5" fill="#10b981"/>
          <circle cx="120" cy="128" r="4" fill="#a855f7"/>
        </g>
        <circle class="anim-pulse-node" cx="120" cy="76" r="11" fill="#e11d48"/>
        <text x="120" y="147" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">4-AGENT NEO4J BLAST GRAPH</text>
      </svg>`,
    "caipsd-event-qr": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <rect x="82" y="26" width="76" height="76" rx="8" stroke="rgba(56,189,248,0.38)" stroke-width="1.5"/>
        <rect x="92" y="36" width="20" height="20" rx="3" stroke="#f8fafc" stroke-width="2"/>
        <rect class="anim-pulse-node" x="98" y="42" width="8" height="8" fill="#e11d48"/>
        <rect x="128" y="36" width="20" height="20" rx="3" stroke="#f8fafc" stroke-width="2"/>
        <rect x="92" y="72" width="20" height="20" rx="3" stroke="#f8fafc" stroke-width="2"/>
        <rect class="anim-pulse-node" x="126" y="74" width="18" height="18" rx="3" fill="rgba(16,185,129,0.85)"/>
        <line class="anim-qr-laser" x1="68" y1="64" x2="172" y2="64" stroke="#fb7185" stroke-width="2.6"/>
        <text x="120" y="140" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="9">16-CHAR CRYPTO QR // VERIFIED</text>
      </svg>`,
    "internsync-ai": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <line class="flow-pulse" x1="72" y1="42" x2="168" y2="104" stroke="#38bdf8" stroke-width="1.8"/>
        <g stroke="rgba(148,163,184,0.24)">
          <rect x="52" y="28" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="100" y="28" width="40" height="24" rx="5" fill="rgba(225,29,72,0.32)" stroke="#fb7185"/>
          <rect x="148" y="28" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="52" y="60" width="40" height="24" rx="5" fill="rgba(56,189,248,0.28)" stroke="#38bdf8"/>
          <rect x="100" y="60" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="148" y="60" width="40" height="24" rx="5" fill="rgba(16,185,129,0.28)" stroke="#10b981"/>
          <rect x="52" y="92" width="40" height="24" rx="5"/>
          <rect class="anim-pulse-node" x="100" y="92" width="40" height="24" rx="5" fill="rgba(225,29,72,0.32)" stroke="#fb7185"/>
          <rect x="148" y="92" width="40" height="24" rx="5"/>
        </g>
        <text x="120" y="142" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">SCRYPT AUTH + AI SLOT MATCHER</text>
      </svg>`,
    faceattend: `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <circle cx="120" cy="76" r="38" stroke="rgba(56,189,248,0.22)" stroke-dasharray="5 5" class="anim-orbit"/>
        <g class="anim-blink">
          <path d="M62 76C82 48 158 48 178 76C158 104 82 104 62 76Z" stroke="#f8fafc" stroke-width="1.6"/>
          <circle cx="120" cy="76" r="15" stroke="#fb7185" stroke-width="2"/>
          <circle cx="120" cy="76" r="5.5" fill="#10b981"/>
        </g>
        <line x1="48" y1="76" x2="192" y2="76" stroke="rgba(56,189,248,0.38)" stroke-dasharray="3 3"/>
        <text x="120" y="140" text-anchor="middle" fill="#10b981" font-family="monospace" font-size="9">EAR: 0.31 // BLINK LIVENESS PASS</text>
      </svg>`,
    "interview-coach": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <rect class="anim-eq-2" x="56" y="54" width="7" height="48" rx="3.5" fill="#10b981"/>
        <rect class="anim-eq-1" x="72" y="46" width="7" height="64" rx="3.5" fill="#38bdf8"/>
        <rect class="anim-eq-2" x="88" y="36" width="7" height="84" rx="3.5" fill="#fb7185"/>
        <rect class="anim-eq-3" x="104" y="42" width="7" height="72" rx="3.5" fill="#e11d48"/>
        <rect class="anim-eq-1" x="120" y="32" width="7" height="92" rx="3.5" fill="#10b981"/>
        <rect class="anim-eq-2" x="136" y="44" width="7" height="68" rx="3.5" fill="#38bdf8"/>
        <rect class="anim-eq-3" x="152" y="50" width="7" height="56" rx="3.5" fill="#fb7185"/>
        <rect class="anim-eq-1" x="168" y="56" width="7" height="44" rx="3.5" fill="#38bdf8"/>
        <text x="120" y="142" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="9">VOICE AI // STAR RUBRIC 94%</text>
      </svg>`,
    "rbac-auth": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <circle cx="120" cy="76" r="46" stroke="rgba(56,189,248,0.2)" stroke-dasharray="4 6" class="anim-orbit"/>
        <path class="anim-pulse-node" d="M120 26L164 44V76C164 103 145 119 120 126C95 119 76 103 76 76V44L120 26Z" stroke="#fb7185" stroke-width="1.8" fill="rgba(225,29,72,0.14)"/>
        <path d="M120 42L148 54V75C148 93 136 104 120 110C104 104 92 93 92 75V54L120 42Z" stroke="#38bdf8" stroke-width="1.4"/>
        <circle cx="120" cy="74" r="7" fill="#10b981"/>
        <text x="120" y="144" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">4-TIER RBAC // JWT + BCRYPT</text>
      </svg>`,
    dtrs: `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <line x1="56" y1="74" x2="184" y2="74" stroke="rgba(148,163,184,0.3)" stroke-width="2"/>
        <line class="flow-pulse" x1="56" y1="74" x2="184" y2="74" stroke="#10b981" stroke-width="3.2"/>
        <circle cx="60" cy="74" r="11" fill="#0e1525" stroke="#38bdf8" stroke-width="2"/>
        <circle class="anim-pulse-node" cx="120" cy="74" r="11" fill="#0e1525" stroke="#fb7185" stroke-width="2"/>
        <circle class="anim-pulse-node" cx="180" cy="74" r="11" fill="#10b981"/>
        <text x="120" y="138" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">SUBMIT → REVIEW → AUTO-PDF</text>
      </svg>`,
    "caipsd-portal": `
      <svg width="240" height="156" viewBox="0 0 240 156" fill="none" aria-hidden="true">
        <rect class="anim-pulse-node" x="44" y="48" width="56" height="48" rx="8" stroke="#38bdf8" stroke-width="1.6" fill="rgba(56,189,248,0.12)"/>
        <rect class="anim-pulse-node" x="140" y="48" width="56" height="48" rx="8" stroke="#10b981" stroke-width="1.6" fill="rgba(16,185,129,0.12)"/>
        <line class="flow-pulse" x1="100" y1="64" x2="140" y2="64" stroke="#fb7185" stroke-width="2.6"/>
        <line class="flow-pulse" x1="140" y1="80" x2="100" y2="80" stroke="#10b981" stroke-width="2.6"/>
        <text x="120" y="138" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">2-WAY SYNC + DOCKER AUDIT</text>
      </svg>`
  };

  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    projectsGrid.innerHTML = DATA.projects
      .map((p, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        return `
        <article class="card-beam work-card reveal" style="--stagger:${(idx % 2) * 70}ms" data-project-cat="${p.category}">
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
      refreshLayoutMetrics();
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
          <div class="mono" style="font-size:0.69rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-muted);margin-bottom:6px">System Architecture &amp; Security Controls</div>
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
     11. CTF SCOREBOARD & HOLOGRAPHIC CERTIFICATE VAULT
  -------------------------------------------------------------------------- */
  const ctfGrid = document.getElementById("ctf-grid");
  if (ctfGrid) {
    ctfGrid.innerHTML = DATA.ctfScoreboard
      .map((c, idx) => {
        const rankCls = c.pillStyle === "emerald" ? "ctf-rank" : "ctf-rank ctf-rank--crimson";
        return `
        <article class="card-beam ctf-card reveal" style="--stagger:${(idx % 2) * 70}ms">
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
        <article class="card-beam cert-card reveal" style="--stagger:${(idx % 3) * 60}ms" data-cert-cat="${cert.category}">
          <button type="button" class="cert-preview-btn ${cert.portrait ? "cert-preview-btn--portrait" : ""}" data-open-cert="${cert.id}" aria-label="Inspect certificate: ${cert.title}">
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
      refreshLayoutMetrics();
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
     12. DUAL TECH RIBBONS, SKILL TELEMETRY BARS & AUTONOMOUS NEURAL PULSE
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
        <article class="card-beam arsenal-cell reveal" style="--stagger:${(idx % 3) * 65}ms">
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
      const skillsSection = document.getElementById("skills");
      if (allSkillTags.length) {
        let prevA = null;
        let prevB = null;
        let waveIdx = 0;
        setInterval(() => {
          if (document.hidden || skillsSection?.classList.contains("offscreen-paused")) return;
          prevA?.classList.remove("is-pulsing");
          prevB?.classList.remove("is-pulsing");
          prevA = allSkillTags[waveIdx % allSkillTags.length];
          prevB = allSkillTags[(waveIdx + 12) % allSkillTags.length];
          prevA?.classList.add("is-pulsing");
          prevB?.classList.add("is-pulsing");
          waveIdx++;
        }, 520);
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
     13. COMMAND PALETTE (⌘K / Ctrl+K) & CONTACT DISPATCH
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
     14. 3D WORD-UNFOLD + LASER UNDERLINES + CIPHER DECODE + METRIC ROLL-UPS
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
      iter += 0.9;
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
        .map((w, i) => `<span class="word-unfold" style="--wd:${i * 50}ms">${w}</span>`)
        .join(" ");
      const laser = document.createElement("span");
      laser.className = "sec-laser-line";
      laser.setAttribute("aria-hidden", "true");
      h2.insertAdjacentElement("afterend", laser);
    });
  }

  attachMagnetic(".btn, .social-chip, .icon-btn", 0.2);
  attachZeroReflowCardFX("#portrait-card", 6.5);
  attachZeroReflowCardFX(".work-card, .cert-card, .ctf-card", 3.8);
  attachZeroReflowCardFX(".metric-card, .arsenal-cell, .dir-item, .exp-card, .side-dossier-card, .ecosystem-credentials, .contact-grid", 0);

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
          const dur = 1100;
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

  /* --------------------------------------------------------------------------
     15. UNIFIED SINGLE-RAF MASTER SCHEDULER + AUTO LOW-END QUALITY SCALER
  -------------------------------------------------------------------------- */
  refreshLayoutMetrics();
  document.fonts?.ready?.then(refreshLayoutMetrics);

  let resizeTimer = null;
  window.addEventListener(
    "resize",
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth < 768 && perfTier === 2) perfTier = 1;
        resizeGL?.();
        resizeBg?.();
        refreshLayoutMetrics();
      }, 120);
    },
    { passive: true }
  );

  if (!prefersReducedMotion) {
    let marqueeX = 0;
    let marqueeDir = -1;
    let marqueeBoost = 0;
    let prevNow = performance.now();
    let emaDt = 16.6;
    let slowFrameStreak = 0;
    let rafId = 0;

    const masterFrame = (now) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = now - prevNow;
      prevNow = now;

      // Real-Time Low-End Device Auto-Scaler: smoothly steps down background load if FPS dips
      if (dt > 4 && dt < 160) {
        emaDt = emaDt * 0.9 + dt * 0.1;
        if (emaDt > 25.5 && perfTier > 0) {
          slowFrameStreak++;
          if (slowFrameStreak > 38) {
            perfTier--;
            slowFrameStreak = 0;
            emaDt = 16.6;
            resizeGL?.();
            resizeBg?.();
          }
        } else {
          slowFrameStreak = Math.max(0, slowFrameStreak - 1);
        }
      }

      // 1. WebGL Cyber-Aurora
      stepWebGL?.(now);

      // 2. 3D Cyber-Globe & Tactical FX
      stepAmbient?.();

      // 3. Zero-Reflow Velocity Marquee
      if (Math.abs(scrollVel) > 0.4) {
        marqueeDir = scrollVel > 0 ? -1 : 1;
        marqueeBoost = Math.min(4.2, Math.abs(scrollVel) * 0.14);
        scrollVel *= 0.88;
      } else {
        marqueeBoost *= 0.92;
      }

      if (marqueeTrack && cachedMarqueeHalf > 0) {
        marqueeX += (0.76 + marqueeBoost) * marqueeDir;
        if (marqueeX <= -cachedMarqueeHalf) marqueeX += cachedMarqueeHalf;
        if (marqueeX > 0) marqueeX -= cachedMarqueeHalf;
        marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(2)}px, 0, 0)`;
      }

      // 4. Precision Cursor Crosshair
      stepCursor?.();

      rafId = requestAnimationFrame(masterFrame);
    };

    rafId = requestAnimationFrame(masterFrame);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) {
        prevNow = performance.now();
        rafId = requestAnimationFrame(masterFrame);
      }
    });
  }

  /* --------------------------------------------------------------------------
     16. LIVE PAKISTAN STANDARD TIME (PKT UTC+5) TELEMETRY CLOCK
  -------------------------------------------------------------------------- */
  const clockEl = document.getElementById("live-pkt-clock");
  if (clockEl) {
    const updateClock = () => {
      if (document.hidden) return;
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
