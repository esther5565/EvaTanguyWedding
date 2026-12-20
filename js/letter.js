/* The actual Cormorant Garamond Light Italic ampersand, sampled from its
   existing font outline. Each pair of edges follows one calligraphic stroke.
   The loop becomes the left cord; the ascending stroke and swash join into
   the right cord. There is no separate floating ampersand or rope drawing. */
const LETTER_RIBBONS = [
  { dir: -1, start: 0, end: 1,
    a: [
      [382.0,429.0],[367.3,443.3],[349.9,454.1],[330.5,460.8],[310.2,464.3],[289.7,464.9],[269.3,462.8],[249.2,458.3],
      [229.8,451.7],[211.0,443.3],[193.1,433.4],[176.0,422.0],[159.9,409.2],[144.8,395.2],[130.8,380.1],[118.1,364.1],
      [106.8,346.9],[97.2,328.7],[89.2,309.8],[83.0,290.2],[78.6,270.1],[75.8,249.8],[74.7,229.3],[75.2,208.7],
      [77.3,188.3],[81.2,168.1],[86.6,148.3],[93.7,129.0],[102.4,110.4],[112.6,92.6],[124.4,75.7],[137.5,60.0],
      [152.1,45.5],[167.9,32.4],[184.9,20.8],[202.9,10.8],[221.7,2.6],[241.2,-3.8],[261.3,-8.2],[281.6,-10.9],
      [302.2,-12.0],[322.7,-11.5],[343.2,-9.8],[363.5,-6.5],[383.4,-1.7],[403.0,4.7],[421.9,12.6],[440.2,22.0],
      [457.6,33.0],[473.9,45.5],[489.0,59.4],[503.0,74.4],[515.7,90.6],[527.2,107.6],[537.6,125.3],[546.8,143.7],
      [554.8,162.7],[561.6,182.0],[567.5,201.7],[572.4,221.7],[576.4,241.8],[579.6,262.1],[582.1,282.5],[584.0,303.0],
    ],
    b: [
      [335.0,386.0],[325.7,401.1],[314.0,414.4],[299.8,425.0],[283.5,431.9],[266.4,436.8],[248.8,438.9],[231.1,437.6],
      [214.1,432.5],[198.5,424.2],[184.3,413.5],[171.7,401.1],[160.6,387.2],[150.9,372.3],[142.6,356.6],[135.6,340.3],
      [129.8,323.6],[125.3,306.4],[122.6,288.8],[121.0,271.2],[120.5,253.4],[121.2,235.7],[123.3,218.1],[126.7,200.6],
      [131.5,183.5],[137.4,166.8],[144.4,150.5],[152.6,134.7],[161.9,119.7],[172.4,105.3],[184.0,91.9],[196.5,79.3],
      [210.0,67.7],[224.3,57.3],[239.5,48.0],[255.3,40.0],[271.8,33.4],[288.7,28.2],[306.1,24.6],[323.8,22.5],
      [341.5,22.0],[359.2,22.9],[376.8,25.1],[394.2,28.7],[411.2,33.7],[427.7,40.3],[443.6,48.3],[458.6,57.7],
      [472.7,68.5],[485.8,80.5],[497.8,93.5],[508.8,107.5],[518.6,122.3],[527.5,137.7],[535.4,153.6],[542.3,169.9],
      [548.2,186.7],[553.2,203.7],[557.3,221.0],[560.7,238.4],[563.4,255.9],[565.5,273.6],[567.0,291.3],[568.0,309.0],
    ],
  },
  { dir: 1, start: 0, end: 1,
    a: [
      [106.0,205.0],[113.7,211.4],[121.4,217.7],[129.1,224.0],[136.8,230.3],[144.6,236.5],[152.4,242.7],[160.2,248.9],
      [168.1,255.0],[175.9,261.2],[183.8,267.3],[191.7,273.4],[199.5,279.5],[207.4,285.6],[215.3,291.7],[223.1,297.9],
      [230.9,304.0],[238.8,310.2],[246.6,316.4],[254.4,322.6],[262.2,328.8],[270.0,335.0],[277.8,341.2],[285.5,347.5],
      [293.2,353.9],[300.8,360.3],[308.4,366.7],[315.9,373.3],[323.4,379.9],[330.7,386.6],[338.1,393.4],[345.3,400.2],
      [352.5,407.1],[359.6,414.1],[366.6,421.2],[373.4,428.4],[380.2,435.8],[386.7,443.3],[393.1,451.0],[399.3,458.8],
      [405.2,466.7],[411.0,474.9],[416.5,483.2],[421.7,491.7],[426.5,500.4],[430.7,509.5],[434.3,518.8],[437.2,528.3],
      [439.3,538.0],[440.6,547.9],[441.0,557.9],[440.5,567.8],[439.0,577.6],[435.7,587.0],[430.7,595.6],[424.3,603.2],
      [417.2,610.2],[410.7,617.8],[407.4,627.1],[407.2,637.0],[409.7,646.6],[415.6,654.6],[424.2,659.5],[434.0,661.0],
    ],
    b: [
      [115.0,196.0],[123.0,202.5],[131.0,208.9],[139.1,215.3],[147.2,221.7],[155.3,228.0],[163.4,234.3],[171.6,240.5],
      [179.8,246.7],[188.0,252.9],[196.2,259.1],[204.5,265.2],[212.7,271.4],[221.0,277.6],[229.1,283.8],[237.3,290.1],
      [245.4,296.4],[253.6,302.7],[261.7,309.0],[269.7,315.4],[277.8,321.8],[285.8,328.3],[293.8,334.7],[301.7,341.3],
      [309.7,347.8],[317.5,354.4],[325.4,361.1],[333.1,367.9],[340.8,374.7],[348.4,381.6],[356.0,388.6],[363.5,395.6],
      [371.0,402.7],[378.3,409.9],[385.6,417.1],[392.9,424.4],[400.0,431.9],[406.9,439.5],[413.7,447.2],[420.4,455.0],
      [426.8,463.0],[433.1,471.2],[439.2,479.5],[445.1,487.9],[450.7,496.6],[456.1,505.3],[461.2,514.3],[465.8,523.4],
      [470.0,532.8],[473.6,542.5],[476.6,552.3],[479.0,562.3],[480.7,572.4],[481.7,582.7],[482.0,593.0],[481.5,603.2],
      [480.1,613.4],[477.6,623.4],[473.8,632.9],[468.5,641.8],[461.8,649.5],[453.6,655.7],[444.2,659.7],[434.0,661.0],
    ],
  },
  { dir: 1, start: 0.23, end: 0.78,
    a: [
      [394.0,234.0],[385.3,235.4],[377.6,239.9],[372.6,247.2],[370.5,255.8],[370.0,264.7],[370.5,273.6],[372.0,282.3],
      [374.5,290.9],[377.9,299.1],[382.2,306.9],[387.2,314.3],[392.8,321.2],[398.9,327.7],[405.5,333.7],[412.5,339.1],
      [419.9,344.0],[427.7,348.4],[435.7,352.2],[444.1,355.4],[452.6,357.9],[461.3,359.7],[470.2,360.7],[479.1,361.0],
      [487.9,360.6],[496.8,359.5],[505.5,357.9],[514.2,355.7],[522.7,353.0],[531.0,349.9],[539.2,346.5],[547.4,342.9],
      [555.5,339.2],[563.5,335.4],[571.5,331.5],[579.5,327.5],[587.4,323.3],[595.2,319.2],[603.1,315.1],[611.1,311.1],
      [619.1,307.2],[627.1,303.4],[635.2,299.7],[643.4,296.1],[651.7,292.8],[660.1,290.0],[668.7,287.7],[677.5,286.0],
      [686.3,285.1],[695.2,285.1],[704.0,286.5],[712.1,290.2],[718.2,296.5],[719.9,305.1],[718.5,313.9],[714.7,321.9],
      [710.0,329.5],[705.4,337.1],[702.0,345.3],[701.0,354.1],[702.3,362.9],[707.2,370.2],[715.2,374.0],[724.0,375.0],
    ],
    b: [
      [394.0,234.0],[402.8,235.1],[410.2,239.7],[414.4,247.5],[416.0,256.2],[415.1,265.1],[412.5,273.5],[409.1,281.8],
      [405.7,290.0],[403.1,298.5],[402.0,307.3],[403.6,315.9],[409.2,322.8],[416.7,327.4],[425.3,329.5],[434.2,330.0],
      [443.1,329.5],[451.9,328.4],[460.6,326.6],[469.2,324.2],[477.6,321.4],[485.8,318.1],[494.0,314.5],[502.1,310.8],
      [510.1,307.1],[518.1,303.2],[526.0,299.2],[533.9,295.1],[541.8,290.9],[549.6,286.7],[557.5,282.6],[565.4,278.6],
      [573.4,274.6],[581.4,270.8],[589.5,267.1],[597.6,263.5],[605.8,260.0],[614.1,257.0],[622.6,254.4],[631.3,252.4],
      [640.1,250.9],[648.9,250.1],[657.8,250.1],[666.6,250.9],[675.4,252.6],[683.8,255.2],[692.0,258.8],[699.7,263.2],
      [707.0,268.3],[713.8,274.0],[720.1,280.2],[725.8,287.0],[731.0,294.3],[735.5,301.9],[739.4,309.9],[742.6,318.2],
      [744.9,326.8],[746.4,335.5],[747.0,344.4],[746.7,353.3],[745.0,362.0],[740.5,369.5],[732.8,373.7],[724.0,375.0],
    ],
  },
];

// A single geometric morph draws the glyph and then the two resulting cords.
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
  const fontSize = parseFloat(ampStyle.fontSize);
  if (!cardRect.width || !cardRect.height || !ampRect.width || !ampRect.height || !fontSize) return false;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  // Locate the original text's baseline precisely, so the canvas replaces
  // the existing mark in place rather than introducing a second glyph.
  const baselineMarker = document.createElement("span");
  baselineMarker.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline;letter-spacing:0";
  source.appendChild(baselineMarker);
  const baseline = baselineMarker.getBoundingClientRect().top;
  baselineMarker.remove();
  // Cormorant's outline is in 1000 units per em, with bounds
  // x = 74.6…747 and y = -12…661 (positive y points up).
  const glyphX = 410.8, glyphY = 324.5;
  const originX = ampRect.left + glyphX * fontSize / 1000;
  const originY = baseline - glyphY * fontSize / 1000;
  const centerX = width / 2, centerY = height / 2;
  const growth = Math.max(1.45, Math.min(2.35, width / (ampRect.height * 2.2)));
  const set = (key, val) => layer.style.setProperty(key, String(val));
  set("--card-x", cardRect.left + "px");
  set("--card-y", cardRect.top + "px");
  set("--card-sx", cardRect.width / width);
  set("--card-sy", cardRect.height / height);

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = ampStyle.color;
  const duration = 2000;
  const thickness = Math.max(1.8, Math.min(3, width * .0025));
  const bend = Math.min(20, height * .027, width * .035);
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => { n = clamp(n); return n * n * (3 - 2 * n); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const sample = (edge, t) => {
    const index = clamp(t) * (edge.length - 1);
    const i = Math.floor(index);
    return mix(edge[i], edge[Math.min(i + 1, edge.length - 1)], index - i);
  };
  let done = false, raf = 0, timer = 0;
  const start = performance.now();

  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    ctx.clearRect(0, 0, width, height);
    layer.hidden = true;
    layer.classList.remove("is-opening");
    gate.hidden = true;
    gate.classList.remove("unsealing");
    onFinish();
  }

  function draw(now) {
    if (done) return;
    const elapsed = now - start;
    if (elapsed >= duration) { finish(); return; }
    ctx.clearRect(0, 0, width, height);

    const turn = ease(elapsed / 590);
    const angle = turn * Math.PI / 2;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const scale = fontSize / 1000 * lerp(1, growth, turn);
    const x = lerp(originX, centerX, turn), y = lerp(originY, centerY, turn);
    const pull = ease((elapsed - 570) / 780);
    const join = ease((elapsed - 570) / 330);
    // Once straightened, the actual strands travel offscreen with the paper.
    const exit = ease((elapsed - 1350) / 590) * (width / 2 + 28);
    function rotated(point) {
      const px = (point[0] - glyphX) * scale, py = (glyphY - point[1]) * scale;
      return [x + px * cos - py * sin, y + px * sin + py * cos];
    }
    function rope(dir, t, side) {
      const span = width / 2 + 24;
      const rx = centerX + dir * (5 + span * t + exit);
      const ry = centerY + dir * (4 + bend * Math.sin(t * Math.PI * 2));
      // The rope's edges are normals to the same continuous centreline.
      const dy = dir * bend * Math.PI * 2 * Math.cos(t * Math.PI * 2);
      const slope = dy / (dir * span);
      const normal = thickness / 2 / Math.hypot(slope, 1);
      return [rx - side * slope * normal, ry + side * normal];
    }
    function point(ribbon, edge, t, part) {
      const f = lerp(ribbon.start, ribbon.end, t);
      const side = edge === "a" ? -1 : 1;
      const destination = rope(ribbon.dir, f, side);
      const p = mix(rotated(sample(ribbon[edge], t)), destination, pull);
      if (part !== 2) return p;
      // The separate swash of the original glyph folds into the ascending
      // stroke itself; it becomes part of that cord, never a third rope.
      const diagonal = LETTER_RIBBONS[1];
      const shared = mix(rotated(sample(diagonal[edge], f)), destination, pull);
      return mix(p, shared, join);
    }

    LETTER_RIBBONS.forEach((ribbon, part) => {
      // The swash is fully coincident with the right cord after it merges.
      // Drawing only the union avoids an antialiased seam along that cord.
      if (part === 2 && join === 1) return;
      const n = ribbon.a.length;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const p = point(ribbon, "a", i / (n - 1), part);
        if (i === 0) ctx.moveTo(...p); else ctx.lineTo(...p);
      }
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(...point(ribbon, "b", i / (n - 1), part));
      ctx.closePath();
      ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }

  layer.hidden = false;
  void layer.offsetWidth;
  gate.classList.add("unsealing");
  layer.classList.add("is-opening");
  draw(start);
  timer = setTimeout(finish, duration);
  return true;
}
