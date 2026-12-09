/* Ehab Khedr Studio — renders the slate and the reveal animations.
   Data mirrors ehabkhedr.com/studio (single source there; this is the brand front). */

const projects = [
  {
    slug: "wear-the-weather",
    brand: "Pixel Silk",
    title: "Wear the Weather",
    format: "Brand film · Ad / Fashion & Apparel",
    status: "In production",
    summary: "A wardrobe that answers the city. Launch film for Pixel Silk's first collection of digital style and wardrobe planners.",
    tools: ["Dreamina AI", "Kling", "ElevenLabs", "Magnific"],
    hub: "https://ehabkhedr.com/studio/wear-the-weather",
  },
  {
    slug: "the-reel-and-the-real",
    brand: "Travel with Ehab",
    title: "The Reel and the Real",
    format: "Brand short · Ad / Experimental",
    status: "In production",
    summary: "A split screen between travel hype and the decision data that replaces it. Illustration only; every number is sourced.",
    tools: ["Luma", "OpenArt", "ElevenLabs", "CapCut"],
    hub: "https://ehabkhedr.com/studio/the-reel-and-the-real",
  },
  {
    slug: "it-just-knows",
    brand: "Spec work",
    title: "It Just Knows",
    format: "Spec ad · Automotive (Cars24)",
    status: "In production",
    summary: "Three owners, three cities, one car that keeps its history. Built on Cars24's official assets.",
    tools: ["Kling", "ElevenLabs", "OpenArt", "CapCut"],
    hub: "https://ehabkhedr.com/studio/it-just-knows",
  },
  {
    slug: "capsule",
    brand: "Pixel Silk",
    title: "Capsule",
    format: "Music film · Music Video",
    status: "In production",
    summary: "One model, twelve garments, one original track. A capsule-wardrobe film cut to a tempo map.",
    tools: ["ElevenMusic", "Alibaba Cloud", "TapNow", "CapCut"],
    hub: "https://ehabkhedr.com/studio/capsule",
  },
  {
    slug: "refractide",
    brand: "Ehab Khedr Games",
    title: "Refractide",
    format: "Game · Puzzle & Strategy",
    status: "Built",
    summary: "A laser-refraction roguelite in the browser. 26 KB, zero external assets, 60 fps.",
    tools: ["TypeScript", "Canvas 2D", "Web Audio"],
    hub: "https://ehabkhedr.com/studio/refractide",
  },
  {
    slug: "how-one-engineer-ships",
    brand: "Studio",
    title: "How One Engineer Ships an Award Slate",
    format: "Behind the scenes",
    status: "In production",
    summary: "The pipeline, the costs and the failures behind eight pieces built in one month.",
    tools: ["CapCut", "ElevenLabs", "VEED"],
    hub: "https://ehabkhedr.com/studio/how-one-engineer-ships",
  },
  {
    slug: "how-the-music-film-was-made",
    brand: "Studio",
    title: "How the Music Film Was Made",
    format: "Behind the scenes",
    status: "In production",
    summary: "From prompt to beat grid: the track's iterations, the discarded shots, the tempo map.",
    tools: ["ElevenMusic", "CapCut"],
    hub: "https://ehabkhedr.com/studio/how-the-music-film-was-made",
  },
  {
    slug: "how-refractide-works",
    brand: "Studio",
    title: "How Refractide Works",
    format: "Behind the scenes",
    status: "In production",
    summary: "Deterministic ray traversal, Snell-law refraction and procedural audio in 26 kilobytes.",
    tools: ["CapCut", "ElevenLabs"],
    hub: "https://ehabkhedr.com/studio/how-refractide-works",
  },
];

function renderWork() {
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  grid.innerHTML = projects
    .map((p) => {
      const tags = p.tools.map((t) => `<span>${t}</span>`).join("");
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
        <a class="card-link" href="${p.hub}" target="_blank" rel="noopener noreferrer">Open hub ↗</a>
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
