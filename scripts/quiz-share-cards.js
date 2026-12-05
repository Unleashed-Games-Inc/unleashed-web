// Draws the link-preview cards for the class quiz (one per future class) and posts them to the
// local receiver in build-quiz-share.py. Not loaded by the site.
//
// How to rebuild the cards and pages after changing a class name, colour or the card design:
//   1. python3 scripts/build-quiz-share.py serve      (receives the images, port 8749)
//   2. serve the site locally, open /quiz/ in a browser, paste this file into the console,
//      then run:  await buildShareCards()
//      (and  await buildCoverCard()  for the quiz's own preview card, quiz-cover.jpg)
//   3. stop the receiver, then:  python3 scripts/build-quiz-share.py pages
//
// It uses the quiz page's own data and drawing code (CLASSES, VIRTUE, drawGlass, emblemsReady, loadImage, spaced, a),
// so the cards always match the windows on the page.

const SHARE_W = 1200, SHARE_H = 630;            // the size link previews expect
const SHARE_RECEIVER = "http://localhost:8749"; // build-quiz-share.py serve

async function drawShareCard(c) {
  const cv = VIRTUE[c.virtue], W = SHARE_W, H = SHARE_H;
  await Promise.all(["600 100px 'Trajan Pro'", "700 30px 'Trajan Pro'", "500 36px 'Carter Sans'"].map(f => document.fonts.load(f)));
  const logo = await loadImage("../assets/logo-haven-640.webp");
  await emblemsReady; // the class emblems the window carries
  const cnv = document.createElement("canvas"); cnv.width = W; cnv.height = H;
  const ctx = cnv.getContext("2d");
  ctx.fillStyle = "#0A0A0F"; ctx.fillRect(0, 0, W, H);
  // light from the window on the left, a gold wash on the right
  let g = ctx.createRadialGradient(270, 320, 30, 270, 320, 520);
  g.addColorStop(0, cv.glass[0] + "66"); g.addColorStop(.5, cv.glass[0] + "1c"); g.addColorStop(1, "rgba(10,10,15,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(800, 60, 10, 800, 60, 520);
  g.addColorStop(0, "rgba(212,166,73,.2)"); g.addColorStop(1, "rgba(212,166,73,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // frame and corner brackets
  ctx.strokeStyle = "rgba(212,166,73,.35)"; ctx.lineWidth = 2; ctx.strokeRect(22, 22, W - 44, H - 44);
  ctx.strokeStyle = "rgba(212,166,73,.85)"; ctx.lineWidth = 4; ctx.beginPath();
  [[40, 40, 1, 1], [W - 40, 40, -1, 1], [40, H - 40, 1, -1], [W - 40, H - 40, -1, -1]].forEach(([x, y, dx, dy]) => {
    ctx.moveTo(x + 38 * dx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + 38 * dy);
  });
  ctx.stroke();
  // the window
  const glass = document.createElement("canvas"); drawGlass(glass, c, 1, 3);
  const gw = 250, gh = gw * 380 / 200, gx = 145, gy = (H - gh) / 2;
  ctx.save(); ctx.shadowColor = cv.glass[0]; ctx.shadowBlur = 80; ctx.drawImage(glass, gx, gy, gw, gh); ctx.restore();
  ctx.drawImage(glass, gx, gy, gw, gh);
  // words, centred in the right-hand column
  const cx = 800;
  const lw = 250, lh = lw * logo.height / logo.width; ctx.drawImage(logo, cx - lw / 2, 44, lw, lh);
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#D4A649"; ctx.font = "700 22px 'Trajan Pro', serif"; spaced(ctx, 6);
  ctx.fillText("MY CALLING", cx, 232);
  // the calling is the largest word; long names shrink to stay inside the column
  ctx.fillStyle = "#E8E6E0"; spaced(ctx, 4);
  let px = 104; do { ctx.font = "600 " + px + "px 'Trajan Pro', serif"; px -= 2; } while (ctx.measureText(c.name.toUpperCase()).width > 640 && px > 50);
  ctx.fillText(c.name.toUpperCase(), cx, 328);
  ctx.fillStyle = "#9B9A94"; ctx.font = "500 27px 'Carter Sans', sans-serif"; spaced(ctx, 0);
  ctx.fillText("a wielder of " + cv.element, cx, 374);
  // then the class of today, as where its path begins
  ctx.fillStyle = "#D4A649"; ctx.font = "700 19px 'Trajan Pro', serif"; spaced(ctx, 5);
  ctx.fillText(("Every " + c.name + " begins as " + a(c.today).split(" ")[0]).toUpperCase(), cx, 442);
  ctx.fillStyle = "#E8E6E0"; ctx.font = "600 50px 'Trajan Pro', serif"; spaced(ctx, 3);
  ctx.fillText(c.today.toUpperCase(), cx, 498);
  ctx.fillStyle = "#E8C97A"; ctx.font = "700 17px 'Trajan Pro', serif"; spaced(ctx, 3);
  ctx.fillText("FIND YOUR CALLING  ·  UNLEASHEDGAMES.COM/QUIZ", cx, 562);
  return new Promise(ok => cnv.toBlob(ok, "image/jpeg", .9));
}

async function buildShareCards() {
  const manifest = [];
  // one card for each path to each class: a class with two paths (see SECOND_PATH) gets two
  for (const c of CLASSES.flatMap(k => k.paths.map(today => ({ ...k, today })))) {
    const slug = c.today.toLowerCase() + "-" + c.name.toLowerCase();
    const blob = await drawShareCard(c);
    await fetch(SHARE_RECEIVER + "/" + slug + ".jpg", { method: "POST", body: blob });
    manifest.push({ slug, today: c.today, calling: c.name, article: a(c.name), element: VIRTUE[c.virtue].element });
  }
  await fetch(SHARE_RECEIVER + "/manifest.json", { method: "POST", body: JSON.stringify(manifest, null, 2) });
  return manifest.length + " cards sent";
}

// The preview card for the quiz's own address (/quiz/): seven lit windows, one per virtue, under the
// question. Posted to the same receiver as quiz-cover.jpg; quiz/index.html points its og:image at it.
//   await buildCoverCard()
const COVER_WINDOWS = ["Justicar", "Pathfinder", "Frostweaver", "Monk", "Keeper", "Rogue", "Lightbringer"]; // one class per element
async function drawCoverCard() {
  const W = SHARE_W, H = SHARE_H;
  await Promise.all(["600 100px 'Trajan Pro'", "700 30px 'Trajan Pro'"].map(f => document.fonts.load(f)));
  await emblemsReady;
  const logo = await loadImage("../assets/logo-haven-640.webp");
  const cnv = document.createElement("canvas"); cnv.width = W; cnv.height = H;
  const ctx = cnv.getContext("2d");
  ctx.fillStyle = "#0A0A0F"; ctx.fillRect(0, 0, W, H);
  let g = ctx.createRadialGradient(W / 2, 40, 10, W / 2, 40, 560);
  g.addColorStop(0, "rgba(212,166,73,.24)"); g.addColorStop(1, "rgba(212,166,73,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the row of windows, each throwing its own light
  const gw = 142, gh = gw * 380 / 200, gap = 20, x0 = (W - (7 * gw + 6 * gap)) / 2, gy = 318;
  COVER_WINDOWS.forEach((name, i) => {
    const c = CLASSES.find(k => k.name === name), colour = VIRTUE[c.virtue].glass[0];
    const glass = document.createElement("canvas"); drawGlass(glass, c, 1, 3);
    const gx = x0 + i * (gw + gap);
    ctx.save(); ctx.shadowColor = colour; ctx.shadowBlur = 46; ctx.drawImage(glass, gx, gy, gw, gh); ctx.restore();
    ctx.drawImage(glass, gx, gy, gw, gh);
  });
  // frame and corner brackets, as on the result cards
  ctx.strokeStyle = "rgba(212,166,73,.35)"; ctx.lineWidth = 2; ctx.strokeRect(22, 22, W - 44, H - 44);
  ctx.strokeStyle = "rgba(212,166,73,.85)"; ctx.lineWidth = 4; ctx.beginPath();
  [[40, 40, 1, 1], [W - 40, 40, -1, 1], [40, H - 40, 1, -1], [W - 40, H - 40, -1, -1]].forEach(([x, y, dx, dy]) => {
    ctx.moveTo(x + 38 * dx, y); ctx.lineTo(x, y); ctx.lineTo(x, y + 38 * dy);
  });
  ctx.stroke();
  const cx = W / 2;
  const lw = 250, lh = lw * logo.height / logo.width; ctx.drawImage(logo, cx - lw / 2, 34, lw, lh);
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#E8E6E0"; ctx.font = "600 54px 'Trajan Pro', serif"; spaced(ctx, 3);
  ctx.fillText("WHICH HAVEN CLASS ARE YOU?", cx, 232);
  ctx.fillStyle = "#E8C97A"; ctx.font = "700 22px 'Trajan Pro', serif"; spaced(ctx, 5);
  ctx.fillText("SEVEN VIRTUES  ·  TWELVE CHOICES  ·  ONE CALLING", cx, 278);
  return new Promise(ok => cnv.toBlob(ok, "image/jpeg", .9));
}
async function buildCoverCard() {
  await fetch(SHARE_RECEIVER + "/quiz-cover.jpg", { method: "POST", body: await drawCoverCard() });
  return "cover card sent";
}

// The backdrop of the Class Quiz banner in the homepage hero: the seven windows in a row, no words
// (the banner's words are live text on the page). Wide, so it can be cropped to any screen.
async function drawHeroBanner() {
  const W = 2400, H = 1350;
  await emblemsReady;
  const cnv = document.createElement("canvas"); cnv.width = W; cnv.height = H;
  const ctx = cnv.getContext("2d");
  ctx.fillStyle = "#0A0A0F"; ctx.fillRect(0, 0, W, H);
  let g = ctx.createRadialGradient(W / 2, H * .45, 40, W / 2, H * .45, W * .6);
  g.addColorStop(0, "rgba(212,166,73,.16)"); g.addColorStop(1, "rgba(212,166,73,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const gw = 270, gh = gw * 380 / 200, gap = 54, x0 = (W - (7 * gw + 6 * gap)) / 2, gy = 300;
  COVER_WINDOWS.forEach((name, i) => {
    const c = CLASSES.find(k => k.name === name), colour = VIRTUE[c.virtue].glass[0];
    const glass = document.createElement("canvas"); drawGlass(glass, c, 1, 4);
    const gx = x0 + i * (gw + gap);
    // the light each window throws on the floor
    const pool = ctx.createLinearGradient(0, gy + gh, 0, H);
    pool.addColorStop(0, colour + "55"); pool.addColorStop(1, colour + "00");
    ctx.fillStyle = pool; ctx.beginPath();
    ctx.moveTo(gx + 20, gy + gh); ctx.lineTo(gx + gw - 20, gy + gh); ctx.lineTo(gx + gw + 90, H); ctx.lineTo(gx - 90, H); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.shadowColor = colour; ctx.shadowBlur = 90; ctx.drawImage(glass, gx, gy, gw, gh); ctx.restore();
    ctx.drawImage(glass, gx, gy, gw, gh);
  });
  return new Promise(ok => cnv.toBlob(ok, "image/jpeg", .86));
}
async function buildHeroBanner() {
  await fetch(SHARE_RECEIVER + "/quiz-hero.jpg", { method: "POST", body: await drawHeroBanner() });
  return "hero banner sent";
}
