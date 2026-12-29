"use strict";
const releaseBase = "https://github.com/talmes1502/study-desk-downloads/releases/";
async function loadDownloads() {
  const status = document.querySelector("#release-status");
  try {
    const response = await fetch("downloads.json", {cache: "no-cache"});
    if (!response.ok) throw new Error("Downloads unavailable");
    const data = await response.json();
    let available = 0;
    document.querySelectorAll("[data-target]").forEach(button => {
      const item = data.platforms?.[button.dataset.target];
      const note = document.querySelector(`[data-note="${button.dataset.target}"]`);
      if (!item || !item.url?.startsWith(releaseBase + "download/")) {
        button.textContent = "Not available yet";
        note.textContent = "This platform’s installer is still being prepared.";
        return;
      }
      const url = new URL(item.url);
      if (url.protocol !== "https:" || url.hostname !== "github.com") return;
      button.href = url.href;
      button.removeAttribute("aria-disabled");
      button.textContent = button.dataset.target.startsWith("macos") ? "Download for Mac ↓" : "Download for Windows ↓";
      note.textContent = `v${data.version} · ${Math.round(item.size / 1048576)} MB · ${item.format.toUpperCase()}`;
      available++;
    });
    status.textContent = available ? `Version ${data.version} · Installers are hosted on GitHub Releases.` : "The first installers are being prepared. Check Releases for progress.";
    if (data.release_url?.startsWith(releaseBase)) document.querySelector("#all-releases").href = data.release_url;
  } catch {
    status.textContent = "Could not load the download list. You can still find installers under All releases.";
    document.querySelectorAll("[data-target]").forEach(button => {button.textContent = "See GitHub Releases ↗";button.href = releaseBase;button.removeAttribute("aria-disabled");});
  }
}
loadDownloads();
