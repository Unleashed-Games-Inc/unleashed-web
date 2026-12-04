// Draws the 21 link-preview cards for the class quiz (one per future class) and posts them to the
// local receiver in build-quiz-share.py. Not loaded by the site.
//
// How to rebuild the cards and pages after changing a class name, colour or the card design:
//   1. python3 scripts/build-quiz-share.py serve      (receives the images, port 8749)
//   2. serve the site locally, open /quiz/ in a browser, paste this file into the console,
//      then run:  await buildShareCards()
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
  ctx.fillText("MY AFFINITY IS FOR THE", cx, 236);
  ctx.fillStyle = "#E8E6E0"; ctx.font = "600 104px 'Trajan Pro', serif"; spaced(ctx, 4);
  ctx.fillText(c.today.toUpperCase(), cx, 334);
  ctx.fillStyle = "#D4A649"; ctx.font = "700 20px 'Trajan Pro', serif"; spaced(ctx, 6);
  ctx.fillText("MY CALLING", cx, 402);
  ctx.fillStyle = "#E8E6E0"; ctx.font = "600 50px 'Trajan Pro', serif"; spaced(ctx, 3);
  ctx.fillText(c.name.toUpperCase(), cx, 456);
  ctx.fillStyle = "#9B9A94"; ctx.font = "500 27px 'Carter Sans', sans-serif"; spaced(ctx, 0);
  ctx.fillText("a wielder of " + cv.element, cx, 496);
  ctx.fillStyle = "#E8C97A"; ctx.font = "700 17px 'Trajan Pro', serif"; spaced(ctx, 3);
  ctx.fillText("FIND YOUR CALLING  ·  UNLEASHEDGAMES.COM/QUIZ", cx, 562);
  return new Promise(ok => cnv.toBlob(ok, "image/jpeg", .9));
}

async function buildShareCards() {
  const manifest = [];
  for (const c of CLASSES) {
    const slug = c.today.toLowerCase() + "-" + c.name.toLowerCase();
    const blob = await drawShareCard(c);
    await fetch(SHARE_RECEIVER + "/" + slug + ".jpg", { method: "POST", body: blob });
    manifest.push({ slug, today: c.today, calling: c.name, article: a(c.name), element: VIRTUE[c.virtue].element });
  }
  await fetch(SHARE_RECEIVER + "/manifest.json", { method: "POST", body: JSON.stringify(manifest, null, 2) });
  return manifest.length + " cards sent";
}
