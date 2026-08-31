const OWNER_NAME = "Sai Lakshmi";
const CONTACT_NUMBER = "+91 86882 83737";

const form = document.getElementById("propertyForm");
const propertyInput = document.getElementById("propertyType");
const locationInput = document.getElementById("location");
const priceInput = document.getElementById("price");
const highlightsInput = document.getElementById("highlights");

const previewProperty = document.getElementById("previewProperty");
const previewLocation = document.getElementById("previewLocation");
const previewPrice = document.getElementById("previewPrice");
const previewHighlights = document.getElementById("previewHighlights");

function splitHighlights(value) {
  return value
    .split(/·|,|\|/)
    .map(item => item.trim())
    .filter(Boolean)
    .slice(0, 5);
}

function renderHighlights(items) {
  previewHighlights.innerHTML = "";
  items.forEach(item => {
    const pill = document.createElement("span");
    pill.className = "highlight-pill";
    pill.textContent = item;
    previewHighlights.appendChild(pill);
  });
}

function updatePreview() {
  previewProperty.textContent = propertyInput.value.trim() || "Property Title";
  previewLocation.textContent = locationInput.value.trim() || "Location";
  previewPrice.textContent = priceInput.value.trim() || "Price";
  renderHighlights(splitHighlights(highlightsInput.value));
}

form.addEventListener("submit", event => {
  event.preventDefault();
  updatePreview();

  const status = document.getElementById("statusMessage");
  status.textContent = "Post generated successfully ✓";
  status.classList.add("show");

  document.getElementById("postCard").scrollIntoView({ behavior: "smooth", block: "center" });

  setTimeout(() => {
    status.classList.remove("show");
  }, 2500);
});

function getWrappedLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (let n = 0; n < words.length; n++) {
    const testLine = line ? `${line} ${words[n]}` : words[n];

    if (line && ctx.measureText(testLine).width > maxWidth) {
      lines.push(line);
      line = words[n];
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawLines(ctx, lines, x, y, lineHeight) {
  lines.forEach((text, i) => ctx.fillText(text, x, y + i * lineHeight));
  return y + (lines.length - 1) * lineHeight;
}

function layoutHighlights(ctx, items, startX, startY, maxX, rowHeight, pillPaddingX = 46, gap = 14) {
  let x = startX;
  let y = startY;
  const placed = [];

  items.forEach(item => {
    const pillW = ctx.measureText(item).width + pillPaddingX;
    if (x + pillW > maxX && x !== startX) {
      x = startX;
      y += rowHeight;
    }
    placed.push({ item, x, y, pillW });
    x += pillW + gap;
  });

  return { placed, bottom: placed.length ? y + 12 : startY };
}

function roundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

document.getElementById("downloadBtn").addEventListener("click", () => {
  updatePreview();

  const canvas = document.getElementById("downloadCanvas");
  const ctx = canvas.getContext("2d");
  const W = 1080;
  const CONTENT_X = 60;
  const CONTENT_W = 960;
  const TITLE_Y = 635;
  const TITLE_LINE_H = 54;
  const HIGHLIGHT_ROW_H = 66;
  const FOOTER_H = 150;
  const BOTTOM_GAP = 40;
  const MIN_FOOTER_Y = 930;

  // Measure the variable-length content first so the footer never overlaps it.
  ctx.font = "900 48px Arial";
  const titleLines = getWrappedLines(ctx, propertyInput.value.trim() || "Property Title", CONTENT_W);
  const titleBottomY = TITLE_Y + (titleLines.length - 1) * TITLE_LINE_H;

  const priceBoxY = titleBottomY + 85;
  const priceBoxBottom = priceBoxY + 120;

  const items = splitHighlights(highlightsInput.value);
  ctx.font = "700 20px Arial";
  const highlightsStartY = titleBottomY + 245;
  const { placed: highlightPills, bottom: highlightsBottom } = layoutHighlights(
    ctx, items, CONTENT_X, highlightsStartY, 1020, HIGHLIGHT_ROW_H
  );

  const contentBottom = Math.max(priceBoxBottom, highlightsBottom);
  const footerY = Math.max(MIN_FOOTER_Y, contentBottom + BOTTOM_GAP);
  const H = footerY + FOOTER_H;

  canvas.width = W;
  canvas.height = H;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Header
  ctx.fillStyle = "#0f4c5c";
  ctx.beginPath();
  ctx.arc(95, 90, 48, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 28px Arial";
  ctx.textAlign = "center";
  ctx.fillText("MG", 95, 100);

  ctx.textAlign = "left";
  ctx.fillStyle = "#172033";
  ctx.font = "900 26px Arial";
  ctx.fillText("MANI GROUP REALTY", 165, 85);
  ctx.fillStyle = "#687386";
  ctx.font = "20px Arial";
  ctx.fillText("Homes worth coming home to", 165, 115);

  // Hero
  const grad = ctx.createLinearGradient(0, 160, W, 560);
  grad.addColorStop(0, "#0f4c5c");
  grad.addColorStop(1, "#2d7b82");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 160, W, 400);

  ctx.fillStyle = "rgba(255,255,255,.92)";
  ctx.font = "180px Arial";
  ctx.textAlign = "center";
  ctx.fillText("⌂", W / 2, 430);

  ctx.fillStyle = "#d9a441";
  roundedRect(ctx, 55, 485, 235, 48, 24);
  ctx.fill();
  ctx.fillStyle = "#172033";
  ctx.font = "900 18px Arial";
  ctx.textAlign = "center";
  ctx.fillText("PREMIUM LISTING", 172, 517);

  // Main content
  ctx.textAlign = "left";
  ctx.fillStyle = "#172033";
  ctx.font = "900 48px Arial";
  drawLines(ctx, titleLines, CONTENT_X, TITLE_Y, TITLE_LINE_H);

  ctx.fillStyle = "#687386";
  ctx.font = "26px Arial";
  ctx.fillText(locationInput.value.trim(), CONTENT_X, titleBottomY + 48);

  ctx.fillStyle = "#f1f6f6";
  roundedRect(ctx, CONTENT_X, priceBoxY, 960, 120, 22);
  ctx.fill();

  ctx.fillStyle = "#687386";
  ctx.font = "20px Arial";
  ctx.fillText("Starting from", 90, priceBoxY + 40);
  ctx.fillStyle = "#0f4c5c";
  ctx.font = "900 40px Arial";
  ctx.fillText(priceInput.value.trim(), 90, priceBoxY + 90);

  // Highlights
  ctx.font = "700 20px Arial";
  highlightPills.forEach(({ item, x, y, pillW }) => {
    ctx.fillStyle = "#f7f7f8";
    roundedRect(ctx, x, y - 36, pillW, 48, 24);
    ctx.fill();
    ctx.strokeStyle = "#dde3ea";
    ctx.stroke();
    ctx.fillStyle = "#172033";
    ctx.fillText(item, x + 23, y - 6);
  });

  // Footer
  ctx.fillStyle = "#16212d";
  ctx.fillRect(0, footerY, W, FOOTER_H);
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.font = "16px Arial";
  ctx.textAlign = "left";
  ctx.fillText("CALL / WHATSAPP", 60, footerY + 55);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 26px Arial";
  ctx.fillText(CONTACT_NUMBER, 60, footerY + 95);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.font = "16px Arial";
  ctx.fillText("Presented by", 1020, footerY + 55);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 26px Arial";
  ctx.fillText(OWNER_NAME, 1020, footerY + 95);

  const link = document.createElement("a");
  link.download = "sample-property-post.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

updatePreview();
