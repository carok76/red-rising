// Shared header, footer, cookie banner and behaviour for every page.
(function () {
  const page = document.body.dataset.page || "home";

  const LOGO = `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
    <path d="M3 3l7 6h12l7-6-2 11 3 4-7 3-3 6h-4l-3-6-7-3 3-4L3 3zm8 11l3 3-4-1 1-2zm10 0l1 2-4 1 3-3z"/></svg>`;

  const links = [
    ["home", "index.html", "Home"],
    ["explore", "explore.html", "Explore"],
    ["start", "start.html", "Begin"],
    ["author", "author.html", "Author"],
    ["character", "character.html", "Quiz"],
  ];

  const header = document.createElement("header");
  header.innerHTML = `
    <nav class="container nav">
      <a href="index.html" class="logo" aria-label="Red Rising home">${LOGO} RED RISING</a>
      <ul class="nav-links" id="navLinks">
        ${links.map(([id, href, label]) =>
          `<li><a href="${href}"${id === page ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`).join("")}
      </ul>
      <div class="nav-right">
        <button class="icon-btn" id="themeBtn" aria-label="Toggle light and dark theme">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        </button>
        <a href="start.html" class="btn btn-red btn-sm">Start Reading</a>
        <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
    </nav>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  if (document.body.dataset.flushFooter !== undefined) footer.className = "flush";
  footer.innerHTML = `
    <div class="container">
      <div class="foot-grid">
        <div><h4>Product</h4><ul><li><a href="start.html">Begin the Saga</a></li></ul></div>
        <div><h4>Behind the scenes</h4><ul>
          <li><a href="index.html">About</a></li><li><a href="author.html">The Author</a></li>
          <li><a href="start.html#movie">Press</a></li><li><a href="https://www.piercebrown.com/" target="_blank" rel="noopener">Contact</a></li></ul></div>
        <div><h4>Resources</h4><ul>
          <li><a href="explore.html">Explore the World</a></li><li><a href="character.html">Character Quiz</a></li>
          <li><a href="start.html">Begin the Saga</a></li></ul></div>
        <div><h4>Legal</h4><ul><li><a href="#" data-privacy>Privacy</a></li></ul></div>
      </div>
      <div class="foot-bottom">
        <span>© ${new Date().getFullYear()} Red Rising fan site. Red Rising and its characters belong to Pierce Brown and his publishers.</span>
        <div class="socials">
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
          <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg></a>
          <a href="https://github.com/carok76/red-rising" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg></a>
        </div>
      </div>
    </div>`;
  document.body.append(footer);

  const cookie = document.createElement("div");
  cookie.className = "cookie";
  cookie.setAttribute("role", "dialog");
  cookie.setAttribute("aria-label", "Cookie consent");
  cookie.innerHTML = `
    <span>We use privacy-friendly analytics to understand how visitors use this site. Read our <a href="#" data-privacy>privacy policy</a>.</span>
    <div class="actions">
      <button class="btn btn-ghost btn-sm" data-consent="declined">Decline</button>
      <button class="btn btn-red btn-sm" data-consent="accepted">Accept</button>
    </div>`;
  document.body.append(cookie);

  // Theme toggle (initial theme is set by the inline script in <head>)
  const root = document.documentElement;
  document.getElementById("themeBtn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("rr-theme", root.dataset.theme);
  });

  // Mobile menu
  const nav = document.getElementById("navLinks");
  document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));

  // Cookie banner
  if (!localStorage.getItem("rr-consent")) setTimeout(() => cookie.classList.add("show"), 700);
  cookie.querySelectorAll("[data-consent]").forEach(b => b.addEventListener("click", () => {
    localStorage.setItem("rr-consent", b.dataset.consent);
    cookie.classList.remove("show");
  }));
  document.querySelectorAll("[data-privacy]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    alert("This fan site stores only your theme and cookie choice in your browser. No personal data is collected.");
  }));

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(el);
  });

  // Drifting Martian dust on any <canvas class="dust">
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("canvas.dust").forEach(c => {
    const ctx = c.getContext("2d");
    let W, H, motes = [];
    const dpr = devicePixelRatio || 1;
    function size() {
      W = c.width = c.offsetWidth * dpr;
      H = c.height = c.offsetHeight * dpr;
      motes = Array.from({ length: 70 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: (Math.random() * 1.6 + .4) * dpr,
        vx: (Math.random() * .3 + .05) * dpr,
        vy: (Math.random() - .5) * .15 * dpr,
        a: Math.random() * .5 + .15,
        gold: Math.random() < .35,
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const m of motes) {
        m.x += m.vx; m.y += m.vy;
        if (m.x > W) m.x = 0;
        if (m.y < 0) m.y = H; if (m.y > H) m.y = 0;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.gold ? `rgba(224,168,58,${m.a})` : `rgba(220,70,50,${m.a})`;
        ctx.fill();
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    size(); draw();
    addEventListener("resize", size);
  });
})();
