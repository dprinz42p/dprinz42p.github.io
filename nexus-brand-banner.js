(function () {
  const params = new URLSearchParams(window.location.search);
  const client = params.get("client");
  if (!client) return;

  const rawAccent = (params.get("accent") || "0284c7").replace(/[^0-9a-fA-F]/g, "");
  const accent = (rawAccent.length === 6 || rawAccent.length === 3) ? "#" + rawAccent : "#0284c7";
  const checkout = params.get("checkout") || "https://onrender.com";

  const bar = document.createElement("div");
  bar.id = "nexus-client-preview-bar";
  bar.style.cssText = [
    "position:sticky", "top:0", "z-index:99999",
    "background:#0f172a", "color:#f8fafc",
    "border-bottom:3px solid " + accent,
    "padding:10px 18px", "font-family:system-ui,-apple-system,sans-serif",
    "display:flex", "flex-wrap:wrap", "align-items:center",
    "justify-content:space-between", "gap:10px",
    "box-shadow:0 4px 14px rgba(0,0,0,0.28)"
  ].join(";");

  const left = document.createElement("div");
  left.style.cssText = "font-size:13px;line-height:1.4;";
  left.innerHTML = `<span style="background:${accent};color:#fff;font-weight:700;font-size:11px;padding:2px 8px;border-radius:999px;margin-right:8px;text-transform:uppercase;">Live Client Preview</span>` +
    `Prepared for <strong style="color:#38bdf8;">${client.replace(/</g, "&lt;")}</strong> — Zero-Dependency Standalone Build`;

  const right = document.createElement("div");
  right.style.cssText = "display:flex;gap:8px;align-items:center;";
  right.innerHTML = `<a href="${checkout}" target="_blank" style="background:${accent};color:#fff;text-decoration:none;font-weight:700;font-size:12px;padding:7px 13px;border-radius:7px;">Claim White-Label License (₦25,000) &rarr;</a>`;

  bar.appendChild(left);
  bar.appendChild(right);
  if (document.body) {
    document.body.insertBefore(bar, document.body.firstChild);
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      document.body.insertBefore(bar, document.body.firstChild);
    });
  }
})();
