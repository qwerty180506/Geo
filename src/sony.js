const JSON_URL = "https://allinonereborn2.online/sony/sliv3.json";
const GITHUB_PATH = "sony1080p.m3u";

const FETCH_TIMEOUT_MS = 15000;
const MAX_UPLOAD_ATTEMPTS = 5;
const MIN_CHANNELS = 5;          
const MIN_RATIO_VS_OLD = 0.5;   
const LOCK_KEY = "lock:sony1080p";
const LOCK_TTL_SECONDS = 60;   

/* ------------------------ HELPERS --------------------------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Escape values used in M3U attributes.
function escapeAttribute(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/\r?\n/g, " ")
    .trim();
}

// Display name must be a single line and must not break the EXTINF line.
function cleanName(value = "") {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

// Normalise sport channel names.
function normaliseSportName(name) {
  return name.replace(
    /\b(TEN|PAL|AATH|YAY|MAX|MAX2|WAH|PIX)(\d+)\b/gi,
    "$1 $2"
  );
}

// Timeout-protected fetch.
async function fetchWithTimeout(url, options = {}, timeoutMs = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// Cache-busted URL that survives existing query strings.
function bust(url) {
  const u = new URL(url);
  u.searchParams.set("t", Date.now());
  return u.toString();
}

// Fetch and parse JSON, with validation.
async function fetchJSON(url) {
  const resp = await fetchWithTimeout(bust(url), {
    headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
  });

  if (!resp.ok) {
    throw new Error(`Failed to fetch JSON: ${resp.status} ${resp.statusText}`);
  }

  let data;
  try {
    data = await resp.json();
  } catch {
    throw new Error("Source did not return valid JSON");
  }

  if (!data || typeof data !== "object") {
    throw new Error("Source JSON is not an object");
  }

  return data;
}

// UTF-8 safe Base64 (chunked, so large playlists don't blow the stack).
function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(binary);
}

function fromBase64(b64) {
  const binary = atob(b64.replace(/\s/g, ""));
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

// Compare playlists ignoring the timestamp line.
const stripVolatile = (s) => s.replace(/^# Generated At:.*$/m, "").trim();

const countChannels = (s) => (s.match(/^#EXTINF/gm) || []).length;

/* ---------------------- JSON TO M3U ------------------------ */

function buildChannelList(data) {
  const referer = "https://allinonereborn2.online/";
  const userAgent = "Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";

  const kodiHeaders = [
    `#KODIPROP:inputstream.adaptive.stream_headers=Referer=${encodeURIComponent(referer)}`,
    `#KODIPROP:inputstream.adaptive.stream_headers=User-Agent=${encodeURIComponent(userAgent)}`
  ].join("\n");


  const lines = [];
  let count = 0;

  for (const [key, channel] of Object.entries(data)) {
    if (!channel || typeof channel.m3u8 !== "string") continue;

    const streamURL = channel.m3u8.trim();
    if (!/^https?:\/\//i.test(streamURL)) continue;

    const name = cleanName(normaliseSportName(channel.title || key));
    const logo = channel.logo || "";
    const genre = channel.genre || "Uncategorized";
    const language = channel.language || "";

    lines.push(
      `#EXTINF:-1 ` +
        `tvg-id="${escapeAttribute(channel.id || key)}" ` +
        `tvg-name="${escapeAttribute(name)}" ` +
        `tvg-logo="${escapeAttribute(logo)}" ` +
        `group-title="${escapeAttribute(genre)}" ` +
        `tvg-language="${escapeAttribute(language)}",` +
        name
    );
    lines.push(kodiHeaders);
    lines.push(streamURL);
    lines.push("");
    count++;
  }

  return { lines, count };
}

async function generateM3U() {
  const data = await fetchJSON(JSON_URL);
  const { lines, count } = buildChannelList(data);

  if (count < MIN_CHANNELS) {
    throw new Error(`Only ${count} valid channels found, refusing to publish`);
  }

  const m3u = [
    "#EXTM3U",
    `# Source: ${JSON_URL}`,
    `# Generated At: ${new Date().toISOString()}`,
    "",
    ...lines,
  ].join("\n");

  return { m3u, count };
}

/* ---------------------- GITHUB UPLOAD --------------------- */

async function uploadToGitHub(content, newCount, env) {
  const owner = env.GITHUB_OWNER;
  const repo = env.GITHUB_REPO;
  const token = env.GITHUB_TOKEN;
  const branch = env.GITHUB_BRANCH; // optional

  if (!owner || !repo || !token) {
    throw new Error("Missing GITHUB_OWNER, GITHUB_REPO or GITHUB_TOKEN");
  }

  const api = `https://api.github.com/repos/${owner}/${repo}/contents/${GITHUB_PATH}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Cloudflare-Worker",
    "Cache-Control": "no-cache",
  };

  const encoded = toBase64(content);
  let lastError = "unknown";

  for (let attempt = 1; attempt <= MAX_UPLOAD_ATTEMPTS; attempt++) {
    // Always read a fresh SHA right before writing.
    const getUrl = new URL(api);
    getUrl.searchParams.set("t", Date.now());
    if (branch) getUrl.searchParams.set("ref", branch);

    const oldResp = await fetchWithTimeout(getUrl.toString(), { headers });

    let sha;
    if (oldResp.ok) {
      const oldJson = await oldResp.json();
      sha = oldJson.sha;

      if (oldJson.content && oldJson.encoding === "base64") {
        const oldText = fromBase64(oldJson.content);

        // Nothing meaningful changed, skip the commit.
        if (stripVolatile(oldText) === stripVolatile(content)) {
          console.log("Playlist unchanged, skipping upload");
          return;
        }

        // Sanity guard against a bad/partial source overwriting a good file.
        const oldCount = countChannels(oldText);
        if (oldCount > 0 && newCount < oldCount * MIN_RATIO_VS_OLD) {
          throw new Error(
            `New playlist has ${newCount} channels vs ${oldCount} before, refusing to overwrite`
          );
        }
      }
    } else if (oldResp.status !== 404) {
      lastError = `read ${oldResp.status} ${await oldResp.text()}`;
      if (oldResp.status >= 500 || oldResp.status === 429) {
        await sleep(800 * attempt + Math.random() * 400);
        continue;
      }
      throw new Error(`GitHub read failed: ${lastError}`);
    }

    const putResp = await fetchWithTimeout(api, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Auto-update JSON to M3U playlist",
        content: encoded,
        ...(sha ? { sha } : {}),
        ...(branch ? { branch } : {}),
      }),
    });

    const result = await putResp.text();
    console.log(`GitHub upload status (attempt ${attempt}):`, putResp.status);

    if (putResp.ok) return;

    lastError = `${putResp.status} ${result}`;

    // 409 = branch/file moved, 422 = stale sha, 5xx/429 = transient.
    const retryable =
      putResp.status === 409 ||
      putResp.status === 422 ||
      putResp.status === 429 ||
      putResp.status >= 500;

    if (!retryable) break;

    // Jittered backoff so sibling workers don't retry in lockstep.
    await sleep(600 * attempt + Math.random() * 1000);
  }

  throw new Error(`GitHub upload failed after retries: ${lastError}`);
}

/* ---------------------- LOCK (optional KV) ---------------- */

// If a KV namespace is bound as LOCK_KV, overlapping runs are skipped.
async function acquireLock(env) {
  if (!env?.LOCK_KV) return true;
  try {
    if (await env.LOCK_KV.get(LOCK_KEY)) return false;
    await env.LOCK_KV.put(LOCK_KEY, String(Date.now()), {
      expirationTtl: LOCK_TTL_SECONDS,
    });
  } catch (err) {
    console.log("Lock check failed, continuing:", err.toString());
  }
  return true;
}

async function releaseLock(env) {
  if (!env?.LOCK_KV) return;
  try {
    await env.LOCK_KV.delete(LOCK_KEY);
  } catch {}
}

/* ---------------------- EXPORT ---------------------------- */

// KEEPING ORIGINAL EXPORT FUNCTION NAME.
export async function runFilter1080p(env) {
  if (!(await acquireLock(env))) {
    console.log("Another run is in progress, skipping");
    return null;
  }

  try {
    // 1. Fetch JSON and generate M3U.
    const { m3u, count } = await generateM3U();
    console.log(`Generated ${count} channels`);

    // 2. Small random delay so parallel generators don't hit the repo together.
    if (env?.GITHUB_TOKEN) {
      await sleep(Math.random() * 3000);
      await uploadToGitHub(m3u, count, env);
    } else {
      console.log("Generated playlist (no upload):\n", m3u);
    }

    return m3u;
  } finally {
    await releaseLock(env);
  }
}
