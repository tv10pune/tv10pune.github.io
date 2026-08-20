/* ==========================================================
   TV10 LIVE PUNE — site behaviour
   Pulls latest uploads from the channel's public YouTube RSS
   feed (no API key required) and renders them into #video-grid.
   ========================================================== */

// ---- CONFIG: set your YouTube channel ID here ----
// Find it via any video URL -> channel page -> the UC... in the URL,
// or view-source the channel page and search "channelId".
const YOUTUBE_CHANNEL_ID = "UC5ccTXvecmK6JBd7jycmGDw"; // TV10 L.I.V.E — @TV10LIVE
const MAX_VIDEOS = 6;

document.getElementById("year").textContent = new Date().getFullYear();

async function loadLatestVideos() {
  const grid = document.getElementById("video-grid");
  const fallback = document.getElementById("video-fallback");

  if (!YOUTUBE_CHANNEL_ID || YOUTUBE_CHANNEL_ID.includes("XXXX")) {
    showFallback();
    return;
  }

  // skeleton placeholders while loading
  grid.innerHTML = Array.from({ length: MAX_VIDEOS })
    .map(() => `<div class="video-skeleton"></div>`)
    .join("");

  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

  // Public CORS relays so a static GitHub Pages site can read the feed client-side.
  // Tried in order — free relays occasionally go down, so we don't depend on just one.
  const proxies = [
    (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
    (url) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
    (url) => `https://corsproxy.io/?url=${encodeURIComponent(url)}`,
  ];

  let entries = [];
  let lastError = null;

  for (const buildProxyUrl of proxies) {
    try {
      const res = await fetch(buildProxyUrl(feedUrl));
      if (!res.ok) throw new Error(`Proxy responded ${res.status}`);
      const text = await res.text();
      const xml = new DOMParser().parseFromString(text, "application/xml");

      if (xml.querySelector("parsererror")) throw new Error("Feed did not parse as XML");

      entries = Array.from(xml.querySelectorAll("entry")).slice(0, MAX_VIDEOS);
      if (entries.length === 0) throw new Error("Feed parsed but had no videos");

      break; // success — stop trying further proxies
    } catch (err) {
      lastError = err;
      console.warn("TV10: proxy attempt failed —", err.message);
    }
  }

  if (entries.length > 0) {
    grid.innerHTML = entries.map(renderVideoCard).join("");
  } else {
    console.warn("TV10: all proxy attempts failed —", lastError?.message);
    showFallback();
  }

  function showFallback() {
    grid.innerHTML = "";
    fallback.hidden = false;
  }
}

function renderVideoCard(entry) {
  const title = entry.querySelector("title")?.textContent ?? "TV10 Live Pune";
  const videoId = entry.querySelector("videoId")?.textContent ?? "";
  const link = `https://www.youtube.com/watch?v=${videoId}`;
  const thumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return `
    <a class="video-card" href="${link}" target="_blank" rel="noopener">
      <div class="video-thumb">
        <img src="${thumb}" alt="${escapeHtml(title)}" loading="lazy">
        <div class="video-play"><span>&#9654;</span></div>
      </div>
      <span class="video-title">${escapeHtml(title)}</span>
    </a>
  `;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

loadLatestVideos();
