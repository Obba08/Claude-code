(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Twinkling stars in the hero
  const stars = document.querySelector(".stars");
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = (Math.random() * 4).toFixed(2) + "s";
    stars.appendChild(s);
  }

  // Timeline chip: steps through time while the planet is "playing"
  const steps = ["SECOND 1", "HOUR 1", "DAY 1", "MONTHS", "1,000 YEARS"];
  const chip = document.querySelector(".chip");
  const label = document.getElementById("chip-label");
  const globe = document.getElementById("globe");
  let step = 0, timer = null;

  const setStep = (i) => {
    step = i;
    label.textContent = steps[i];
    chip.classList.remove("swap"); void chip.offsetWidth; chip.classList.add("swap");
  };
  const play = () => { timer = setInterval(() => setStep((step + 1) % steps.length), 1800); };
  const pause = () => { clearInterval(timer); timer = null; };

  globe.addEventListener("click", () => {
    const paused = globe.getAttribute("aria-pressed") === "true";
    globe.setAttribute("aria-pressed", String(!paused));
    paused ? play() : pause();
  });

  // Count-up stat numbers and pop-in stat card when they scroll into view
  const countUp = (el) => {
    const target = Number(el.dataset.count);
    if (reduce) { el.textContent = target; return; }
    const start = performance.now(), dur = 900;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      if (e.target.dataset.count) countUp(e.target);
      else e.target.classList.add("pop");
      io.unobserve(e.target);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count], .stat-card").forEach((el) => io.observe(el));

  // Topic picker
  const pick = document.getElementById("pick");
  document.querySelectorAll(".ideas button").forEach((b) => {
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      document.querySelectorAll(".ideas button").forEach((x) => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      pick.textContent = `⏸ PAUSED: ${b.textContent}. Comment "${b.textContent}" on our latest video to vote for it.`;
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
