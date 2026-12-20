/* The monogram becomes a knot, the two strands pull apart, and the paper
   leaves hinge outward. Nothing from the guest invitation or form is copied. */
function unfoldWeddingLetter(gate, onFinish) {
  const layer = document.getElementById("letter-transition");
  const source = document.getElementById("gate-monogram-amp");
  const card = gate.querySelector(".invitation-card");
  const canvas = document.getElementById("letter-cords");
  if (!layer || !source || !card || !canvas) return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

  const cardRect = card.getBoundingClientRect();
  const ampRect = source.getBoundingClientRect();
  const ampStyle = getComputedStyle(source);
  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  if (!cardRect.width || !cardRect.height || !ampRect.width || !ampRect.height) return false;
  const set = (key, val) => layer.style.setProperty(key, String(val));
  set("--card-x", cardRect.left + "px");
  set("--card-y", cardRect.top + "px");
  set("--card-sx", cardRect.width / width);
  set("--card-sy", cardRect.height / height);
  set("--amp-x", ampRect.left + ampRect.width / 2 + "px");
  set("--amp-y", ampRect.top + ampRect.height / 2 + "px");
  set("--amp-size", ampStyle.fontSize);
  set("--amp-spacing", ampStyle.letterSpacing === "normal" ? "0px" : ampStyle.letterSpacing);
  set("--amp-grow", Math.max(1.45, Math.min(2.35, width / (ampRect.height * 2.2))));

  // Keep the drawn strands crisp on mobile and retina screens without a huge canvas.
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(1.8, Math.min(3, width * .0025));
    ctx.strokeStyle = ampStyle.color;
  }
  const duration = 2000;
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => { n = clamp(n); return n * n * (3 - 2 * n); };
  let done = false, raf = 0, timer = 0;
  const start = performance.now();
  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    if (ctx) ctx.clearRect(0, 0, width, height);
    layer.hidden = true;
    layer.classList.remove("is-opening");
    // Hide the gate before removing the opacity animation from it.
    gate.hidden = true;
    gate.classList.remove("unsealing");
    onFinish();
  }
  function draw(now) {
    if (done) return;
    const elapsed = now - start;
    if (elapsed >= duration) { finish(); return; }
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      // The strands begin inside the rotated ampersand, then flow to opposite
      // edges of the screen as the hinged paper leaves move away.
      const progress = ease((elapsed - 490) / 860);
      const fade = 1 - ease((elapsed - 1480) / 430);
      if (progress > 0 && fade > 0) {
        ctx.globalAlpha = fade * ease((elapsed - 490) / 150);
        const x = width / 2, y = height / 2;
        const reach = (width / 2 + 25) * progress;
        const bend = Math.min(39, height * .062, reach * .24) * (1 - .38 * progress);
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(x, y + dir * 4);
          ctx.bezierCurveTo(
            x + dir * reach * .23, y + dir * bend,
            x + dir * reach * .66, y - dir * bend,
            x + dir * reach, y + dir * bend * .2
          );
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    }
    raf = requestAnimationFrame(draw);
  }

  // The DOM changes are synchronous so the starting glyph and its moving
  // counterpart line up with no extra frame or duplicate symbol.
  layer.hidden = false;
  void layer.offsetWidth;
  gate.classList.add("unsealing");
  layer.classList.add("is-opening");
  raf = requestAnimationFrame(draw);
  // Also finish if animation frames are paused while a tab is in the background.
  timer = setTimeout(finish, duration);
  return true;
}
