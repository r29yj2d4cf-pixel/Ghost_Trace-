/* DARKTRACE OSINT — client-side only */
"use strict";

const platformLinks = [
  ["Instagram", u => `https://www.instagram.com/${u}/`],
  ["TikTok", u => `https://www.tiktok.com/@${u}`],
  ["YouTube", u => `https://www.youtube.com/@${u}`],
  ["Facebook", u => `https://www.facebook.com/${u}`],
  ["X / Twitter", u => `https://x.com/${u}`],
  ["Reddit", u => `https://www.reddit.com/user/${u}/`],
  ["GitHub", u => `https://github.com/${u}`],
  ["Pinterest", u => `https://www.pinterest.com/${u}/`],
  ["Twitch", u => `https://www.twitch.tv/${u}`],
  ["Telegram", u => `https://t.me/${u}`],
  ["Steam", u => `https://steamcommunity.com/id/${u}`],
  ["GitLab", u => `https://gitlab.com/${u}`],
  ["Kaggle", u => `https://www.kaggle.com/${u}`],
  ["Behance", u => `https://www.behance.net/${u}`],
  ["Dribbble", u => `https://dribbble.com/${u}`],
  ["Vimeo", u => `https://vimeo.com/${u}`],
  ["Flickr", u => `https://www.flickr.com/people/${u}/`],
  ["Mastodon", u => `https://mastodon.social/@${u}`],
  ["Medium", u => `https://medium.com/@${u}`],
  ["SoundCloud", u => `https://soundcloud.com/${u}`],
  ["Patreon", u => `https://www.patreon.com/${u}`],
  ["Stack Overflow", u => `https://stackoverflow.com/users?tab=users&search=${u}`],
  ["Roblox", u => `https://www.roblox.com/search/users?keyword=${u}`],
  ["Spotify", u => `https://open.spotify.com/search/${u}`],
  ["LinkedIn", u => `https://www.linkedin.com/search/results/all/?keywords=${u}`],
  ["Snapchat", u => `https://www.snapchat.com/add/${u}`],
  ["Threads", u => `https://www.threads.net/@${u}`],
  ["Tumblr", u => `https://${u}.tumblr.com/`],
  ["Keybase", u => `https://keybase.io/${u}`],
  ["Mastodon (search)", u => `https://mastodon.social/search?q=${u}`]
];

const usernameForm = document.getElementById("usernameForm");
if (usernameForm) {
  usernameForm.addEventListener("submit", event => {
    event.preventDefault();
    const raw = document.getElementById("username").value.trim().replace(/^@+/, "");
    if (!raw) return;
    const safe = raw.slice(0, 60);
    window.location.href = `results.html?username=${encodeURIComponent(safe)}`;
  });
}

const resultsContainer = document.getElementById("platformResults");
if (resultsContainer) {
  const params = new URLSearchParams(window.location.search);
  const username = (params.get("username") || "").trim().replace(/^@+/, "").slice(0, 60);
  const pill = document.getElementById("queryPill");
  const count = document.getElementById("platformCount");
  if (pill) pill.textContent = username ? `@${username}` : "Pseudo manquant";
  if (count) count.textContent = `${platformLinks.length} LIENS`;
  if (!username) {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "Aucun pseudo fourni. Retourne à l'accueil pour lancer une recherche.";
    resultsContainer.append(message);
  } else {
    const encoded = encodeURIComponent(username);
    platformLinks.forEach(([name, makeUrl]) => {
      const card = document.createElement("article");
      card.className = "result-card";
      const title = document.createElement("strong");
      title.textContent = name;
      const status = document.createElement("span");
      status.className = "status-pending";
      status.textContent = "À vérifier";
      const link = document.createElement("a");
      link.href = makeUrl(encoded);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ouvrir la plateforme ↗";
      card.append(title, status, link);
      resultsContainer.append(card);
    });
  }
}

const identityForm = document.getElementById("identityForm");
if (identityForm) {
  const fieldIds = ["fullName", "occupation", "summary", "source1", "source2", "source3"];
  const fieldLabels = ["Nom public / professionnel", "Fonction / activité", "Résumé professionnel", "Source 1", "Source 2", "Source 3"];
  const preview = document.getElementById("identityPreview");
  const exportButton = document.getElementById("exportIdentity");
  let latestRecord = null;

  function safeHttpUrl(value) {
    if (!value) return null;
    try {
      const parsed = new URL(value);
      return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : null;
    } catch {
      return null;
    }
  }

  identityForm.addEventListener("submit", event => {
    event.preventDefault();
    latestRecord = {};
    fieldIds.forEach((id, index) => {
      const value = document.getElementById(id).value.trim();
      latestRecord[fieldLabels[index]] = id.startsWith("source") ? (safeHttpUrl(value) || "") : value;
    });
    preview.replaceChildren();
    const label = document.createElement("span");
    label.className = "preview-label";
    label.textContent = "APERÇU — INFORMATIONS FOURNIES";
    preview.append(label);

    fieldIds.forEach((id, index) => {
      const value = document.getElementById(id).value.trim();
      const row = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `${fieldLabels[index]} : `;
      row.append(strong);
      if (id.startsWith("source") && value) {
        const valid = safeHttpUrl(value);
        if (valid) {
          const anchor = document.createElement("a");
          anchor.href = valid;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.textContent = "Ouvrir la source ↗";
          row.append(anchor);
        } else {
          row.append(document.createTextNode("URL invalide (utilise http:// ou https://)"));
        }
      } else {
        row.append(document.createTextNode(value || "Non renseigné"));
      }
      preview.append(row);
    });
    exportButton.disabled = false;
  });

  document.getElementById("clearIdentity").addEventListener("click", () => {
    identityForm.reset();
    latestRecord = null;
    exportButton.disabled = true;
    preview.replaceChildren();
    const label = document.createElement("span");
    label.className = "preview-label";
    label.textContent = "APERÇU";
    const p = document.createElement("p");
    p.textContent = "Aucune fiche créée.";
    preview.append(label, p);
  });

  exportButton.addEventListener("click", () => {
    if (!latestRecord) return;
    const blob = new Blob([JSON.stringify(latestRecord, null, 2)], { type: "application/json;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = "darktrace-fiche-sources.json";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);
  });
}


/* Name Search: creates search-engine links only; no scraping or personal-data aggregation. */
const nameSearchForm = document.getElementById("nameSearchForm");
if (nameSearchForm) {
  nameSearchForm.addEventListener("submit", event => {
    event.preventDefault();
    const first = document.getElementById("nameFirst").value.trim().slice(0, 60);
    const last = document.getElementById("nameLast").value.trim().slice(0, 60);
    const area = document.getElementById("nameArea").value.trim().slice(0, 80);
    if (!first || !last) return;
    const params = new URLSearchParams({ first, last });
    if (area) params.set("area", area);
    window.location.href = `name-results.html?${params.toString()}`;
  });
}

const nameResults = document.getElementById("nameResults");
if (nameResults) {
  const params = new URLSearchParams(window.location.search);
  const first = (params.get("first") || "").trim().slice(0, 60);
  const last = (params.get("last") || "").trim().slice(0, 60);
  const area = (params.get("area") || "").trim().slice(0, 80);
  const displayName = [first, last].filter(Boolean).join(" ");
  const query = [displayName, area].filter(Boolean).join(" ");
  const pill = document.getElementById("nameQueryPill");
  const count = document.getElementById("nameSourceCount");
  if (pill) pill.textContent = displayName || "Nom manquant";
  const sources = [
    ["Google — pages publiques", `https://www.google.com/search?q=${encodeURIComponent('"' + displayName + '"' + (area ? " " + area : "") + " public profile")}`],
    ["Bing — recherche web", `https://www.bing.com/search?q=${encodeURIComponent('"' + displayName + '"' + (area ? " " + area : ""))}`],
    ["DuckDuckGo — recherche web", `https://duckduckgo.com/?q=${encodeURIComponent('"' + displayName + '"' + (area ? " " + area : ""))}`],
    ["LinkedIn — profils professionnels", `https://www.google.com/search?q=${encodeURIComponent('site:linkedin.com/in "' + displayName + '"' + (area ? " " + area : ""))}`],
    ["GitHub — profils publics", `https://github.com/search?q=${encodeURIComponent(displayName)}&type=users`],
    ["Instagram — pages publiques", `https://www.google.com/search?q=${encodeURIComponent('site:instagram.com "' + displayName + '"' + (area ? " " + area : ""))}`],
    ["TikTok — pages publiques", `https://www.google.com/search?q=${encodeURIComponent('site:tiktok.com "' + displayName + '"' + (area ? " " + area : ""))}`],
    ["X — pages publiques", `https://www.google.com/search?q=${encodeURIComponent('site:x.com "' + displayName + '"' + (area ? " " + area : ""))}`],
    ["Presse et articles", `https://news.google.com/search?q=${encodeURIComponent('"' + displayName + '"' + (area ? " " + area : ""))}`]
  ];
  if (!first || !last) {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "Nom ou prénom manquant. Retourne à l'accueil pour lancer une recherche.";
    nameResults.append(message);
  } else {
    if (count) count.textContent = `${sources.length} SOURCES`;
    sources.forEach(([label, url]) => {
      const card = document.createElement("article");
      card.className = "result-card";
      const title = document.createElement("strong");
      title.textContent = label;
      const status = document.createElement("span");
      status.className = "status-pending";
      status.textContent = "Recherche externe";
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ouvrir la recherche ↗";
      card.append(title, status, link);
      nameResults.append(card);
    });
  }
}
