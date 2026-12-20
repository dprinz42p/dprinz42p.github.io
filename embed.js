(function(){
  var s = document.currentScript;
  if (!s) return;
  var tool = (s.getAttribute("data-tool") || "clients/vendor-order-checkout.html").replace(/^\/+/, "");
  var h = s.getAttribute("data-height") || "640px";
  var wrap = document.createElement("div");
  wrap.style.cssText = "max-width:920px;margin:16px auto;border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 6px 24px rgba(15,23,42,.08)";
  var ifr = document.createElement("iframe");
  ifr.src = "https://dprinz42p.github.io/" + tool;
  ifr.style.cssText = "width:100%;height:" + h + ";border:none;display:block";
  ifr.loading = "lazy";
  var bar = document.createElement("div");
  bar.style.cssText = "background:#0f172a;color:#cbd5e1;padding:8px 14px;font-family:system-ui,sans-serif;font-size:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px";
  bar.innerHTML = '<span>Interactive Tool Powered by <strong style="color:#2dd4bf">Nexus Labs</strong></span><a href="https://dprinz42p.github.io/intake.html?service=White-Label%20Widget%20License" target="_blank" rel="noopener" style="color:#2dd4bf;font-weight:700;text-decoration:none">Get Your Own Branded Widget &rarr;</a>';
  wrap.appendChild(ifr);
  wrap.appendChild(bar);
  s.parentNode.insertBefore(wrap, s.nextSibling);
})();
