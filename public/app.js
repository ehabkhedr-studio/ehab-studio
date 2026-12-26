/* Ehab Khedr Studio — renders the live studio showcase and reveal animations.
   Every card points directly to a verified public showcase or playable build. */

const projects = [
  {
    slug: "coffer-seven",
    brand: "Ehab Khedr Studio",
    title: "COFFER SEVEN — AI Micro-Drama & BTS",
    format: "Vertical micro-drama & BTS · 9:16 (1:02) + 2:00",
    status: "Live",
    summary: "9:16 vertical neo-noir thriller micro-drama and 2:00 3D-first BTS breakdown pairing VEED Fabric H3 lip-synced performances with Meshy 6 Lite props, Blender EEVEE staging, Floyo Wan 2.2 motion, and CapCut mastering.",
    tools: ["VEED Fabric H3", "Meshy 6 Lite", "Blender EEVEE", "Floyo Wan 2.2", "CapCut Pro"],
    hub: "https://youtu.be/DlqMnNtM4V8",
    linkLabel: "Watch Episode 1 ↗",
  },
  {
    slug: "the-last-lighthouse",
    brand: "Ehab Khedr Studio",
    title: "The Last Lighthouse",
    format: "Music film & BTS · 5:10 + 2:40",
    status: "Submitted",
    summary: "Original 5:10 AI cinema music video and 2:40 behind-the-scenes documentary built for Chroma Awards Season 2 with custom 3D staging in Blender EEVEE.",
    tools: ["Blender EEVEE", "ElevenLabs", "Kling AI", "Floyo", "CapCut Pro"],
    hub: "https://contra.com/p/UlgeqmAF-the-last-lighthouse-5-min-ai-cinema-music-video-and-bts",
    linkLabel: "Watch on Contra ↗",
  },
  {
    slug: "aurelia-vault",
    brand: "Ehab Khedr Studio",
    title: "Aurelia Vault",
    format: "Spec ad & BTS · Luxury Finance (65s)",
    status: "Submitted",
    summary: "65-second luxury finance commercial and BTS breakdown pairing PBR 3D modeling in Blender EEVEE with AI motion shots and -14 LUFS broadcast audio.",
    tools: ["Blender EEVEE", "Hyper3D Rodin", "ElevenLabs", "CapCut Pro", "FFmpeg"],
    hub: "https://contra.com/p/gOQBlQRR-aurelia-vault-ai-3-d-luxury-finance-spec-ad-and-bts",
    linkLabel: "Watch on Contra ↗",
  },
  {
    slug: "spec-commercial-reel",
    brand: "Ehab Khedr Studio",
    title: "Spec Commercial Reel — Cars24 & ORBITA",
    format: "Spec ads · Automotive & Telecom",
    status: "Submitted",
    summary: "Two Chroma Awards Season 2 spec commercials: a 60-second automotive spot (Cars24) and a 45-second satellite telecom spot (ORBITA).",
    tools: ["Google Flow", "OpenArt", "Hyper3D", "Blender EEVEE", "ElevenLabs"],
    hub: "https://contra.com/p/W7MkEQsP-spec-commercial-reel-automotive-and-telecom-chroma-s2",
    linkLabel: "Watch on Contra ↗",
  },
  {
    slug: "refractide",
    brand: "Ehab Khedr Studio",
    title: "Refractide",
    format: "Playable game & trailer · 26 KB",
    status: "Live",
    summary: "Laser-refraction browser roguelite (26 KB, zero external assets, 60 fps) paired with a 37-second launch trailer and gameplay showcase.",
    tools: ["TypeScript", "Canvas 2D", "Web Audio", "Blender EEVEE", "CapCut Pro"],
    hub: "https://refractide.ehabkhedr.studio",
    linkLabel: "Play live build ↗",
  },
  {
    slug: "product-launch-demo-films",
    brand: "Ehab Khedr Studio",
    title: "Product Launch Demo Films & Vertical Reels",
    format: "SaaS demos & 9:16 social cuts",
    status: "Live",
    summary: "Software product launch walkthrough films (16:9) and vertical short-form social reels (9:16) engineered from one timeline and mastered to -14 LUFS.",
    tools: ["Remotion", "Blender EEVEE", "CapCut Pro", "FFmpeg", "ElevenLabs"],
    hub: "https://contra.com/p/mcElMoqr-product-launch-demo-films-and-vertical-social-reels",
    linkLabel: "Watch on Contra ↗",
  },
];

function renderWork() {
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  grid.innerHTML = projects
    .map((p) => {
      const tags = p.tools.map((t) => `<span>${t}</span>`).join("");
      const label = p.linkLabel || "View showcase ↗";
      return `
      <article class="work-card reveal">
        <div class="min-w-0">
          <div class="card-meta">
            <span>${p.brand}</span>
            <span class="status">${p.status}</span>
          </div>
          <h3>${p.title}</h3>
          <p class="format">${p.format}</p>
          <p class="summary">${p.summary}</p>
          <div class="tool-tags">${tags}</div>
        </div>
        <a class="card-link" href="${p.hub}" target="_blank" rel="noopener noreferrer">${label}</a>
      </article>`;
    })
    .join("");
}

function observeReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => io.observe(el));
}

renderWork();
observeReveals();
