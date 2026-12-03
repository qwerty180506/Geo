const CHANNELS_JSON_URL = "https://raw.githubusercontent.com/qwerty180506/Geo/refs/heads/main/channels.json";
const COOKIES_JSON_URL = "https://allinonereborn2.online/jstrweb2/cookies.json";
const OUTPUT_PATH = "geo.m3u";

// ---------------- BASE64 SAFE ----------------------
function toBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";

  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary);
}

// ---------------- FETCH JSON HELPER ----------------
async function fetchJsonNoCache(url) {
  const separator = url.includes("?") ? "&" : "?";
  const response = await fetch(`${url}${separator}t=${Date.now()}`, {
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while fetching ${url}`);
  }

  return response.json();
}

// ---------------- EXTRACT COOKIE ---------------------
function extractCookieParam(cookieData) {
  let rawCookie = "";

  if (Array.isArray(cookieData)) {
    const entry = cookieData.find(
      (item) => item && typeof item.cookie === "string" && item.cookie.trim()
    );
    if (entry) {
      rawCookie = entry.cookie.trim();
    }
  } else if (cookieData && typeof cookieData.cookie === "string") {
    rawCookie = cookieData.cookie.trim();
  }

  if (!rawCookie) return "";
  return rawCookie.replace(/^[?&]+/, "");
}

function appendCookieToUrl(streamUrl, cookieParam) {
  if (!cookieParam) return streamUrl;
  const separator = streamUrl.includes("?") ? "&" : "?";
  return `${streamUrl}${separator}${cookieParam}`;
}

// ---------------- EXTRACT CLEARKEY -------------------
function getClearKey(channel) {
  if (typeof channel.clearkey_str === "string" && channel.clearkey_str.trim()) {
    return channel.clearkey_str.trim();
  }
  if (channel.kid && channel.key) {
    return `${String(channel.kid).trim()}:${String(channel.key).trim()}`;
  }
  return "";
}

// ---------------- GENERATE M3U PLAYLIST ------------
export async function generateChannelsM3U() {
  const now = new Date().toISOString();
  console.log("Generating channel playlist at:", now);

  const [channelsData, cookiesData] = await Promise.all([
    fetchJsonNoCache(CHANNELS_JSON_URL),
    fetchJsonNoCache(COOKIES_JSON_URL),
  ]);

  const cookieParam = extractCookieParam(cookiesData);
  const cookieUpdated = Array.isArray(cookiesData)
    ? cookiesData.find((item) => item && item.last_updated)?.last_updated || "N/A"
    : "N/A";

  const channels = Array.isArray(channelsData)
    ? channelsData
    : channelsData.channels || [];

  const output = [
    "#EXTM3U",
    `# Cookies Last Updated: ${cookieUpdated}`,
    `# Generated At: ${now}`,
    "",
  ];

  for (const channel of channels) {
    try {
      if (channel.ok === false) continue;
      if (!channel.url) continue;

      const name = String(channel.name || "Unknown Channel")
        .replace(/,/g, "")
        .trim();
      const group = String(channel.cat || "General")
        .replace(/,/g, "")
        .trim();
      const logo = String(channel.logo || "").trim();
      const streamUrl = appendCookieToUrl(String(channel.url).trim(), cookieParam);
      const clearKey = getClearKey(channel);

      output.push(
        `#EXTINF:-1 tvg-id="${channel.id || ""}" tvg-name="${name}" tvg-logo="${logo}" group-title="${group}",${name}`
      );

      if (streamUrl.toLowerCase().includes(".mpd")) {
        output.push("#KODIPROP:inputstream.adaptive.manifest_type=mpd");
      }

      if (!channel.drm_free && clearKey) {
        output.push("#KODIPROP:inputstream.adaptive.license_type=clearkey");
        output.push(`#KODIPROP:inputstream.adaptive.license_key=${clearKey}`);
      }

      output.push(streamUrl);
      output.push("");
    } catch (err) {
      console.log("Channel parse error:", err.toString());
    }
  }

  return output.join("\n");
}

// ---------------- GITHUB UPLOAD ----------------------
async function uploadToGitHub(content, env) {
  const api = `https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${OUTPUT_PATH}`;

  let sha;

  const oldFile = await fetch(api, {
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "User-Agent": "Cloudflare-Worker",
    },
  });

  if (oldFile.ok) {
    const json = await oldFile.json();
    sha = json.sha;
  }

  const body = {
    message: "Auto update channel playlist",
    content: toBase64(content),
  };

  if (sha) {
    body.sha = sha;
  }

  const upload = await fetch(api, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "Cloudflare-Worker",
    },
    body: JSON.stringify(body),
  });

  const result = await upload.text();
  console.log("GitHub Upload:", upload.status);
  console.log(result);
}

// ---------------- EXPORTED FUNCTION ------------------
export async function runChannelPlaylist(env) {
  const m3u = await generateChannelsM3U();
  await uploadToGitHub(m3u, env);
}
