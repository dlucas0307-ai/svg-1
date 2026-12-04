document.documentElement.classList.add("caliber-shell");
document.title = "Caliber";

const description = document.querySelector('meta[name="description"]');
if (description) {
  description.setAttribute("content", "Caliber - a fast, private browser proxy.");
}

const brandMark = `
  <svg viewBox="0 0 160 160" aria-hidden="true">
    <rect width="160" height="160" rx="36" fill="#111720"/>
    <path d="M112 43A57 57 0 1 0 112 117" fill="none" stroke="#79D8FF" stroke-width="18" stroke-linecap="round"/>
    <path d="M112 43L80 80L112 117" fill="none" stroke="#EDF5FF" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

function ensureBrand() {
  if (!document.body || document.querySelector("#caliber-brand")) return;
  const brand = document.createElement("div");
  brand.id = "caliber-brand";
  brand.innerHTML = brandMark + "<span>Caliber</span>";
  document.body.appendChild(brand);
}

ensureBrand();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", ensureBrand, { once: true });
}
