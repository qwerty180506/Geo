const SOURCE_URLS = {
  gist: "https://gist.githubusercontent.com/Jaidev1805/fe6b7e724666e5ae0940104e22fe4872/raw/playlist.m3u",
  fancode: "https://raw.githubusercontent.com/qwerty180506/Geo/refs/heads/main/fancode_1080p.m3u",
  bexo: "https://raw.githubusercontent.com/drmlive/sliv-live-events/refs/heads/main/sonyliv.m3u",
  local: "https://raw.githubusercontent.com/amazeyourself/tamil-local-iptv/refs/heads/main/channels.m3u",
  sonyliv: "https://raw.githubusercontent.com/qwerty180506/Geo/refs/heads/main/sony1080p.m3u",
  sunnxt: "https://raw.githubusercontent.com/qwerty180506/Geo/refs/heads/main/sunnxt.m3u",
  jiotv: "https://raw.githubusercontent.com/qwerty180506/json/refs/heads/main/geo.m3u",
  vzy: "https://raw.githubusercontent.com/qwerty180506/json/refs/heads/main/vzy.m3u",
  hotstar: "https://raw.githubusercontent.com/qwerty180506/json/refs/heads/main/geohoster.m3u",
  hotstar_events: "https://ambani-ka-4k-adsfree.rtxcric.workers.dev/playlist.m3u"
};

const PRIORITY_ORDER = [
  "jiotv",
  "jiostb",
  //"zee5",
  "sonyliv",
  "sunnxt",
  "hotstar",
  "vzy"
];

const WANTED_MAP = {
  "Sun TV HD - Dolby Vision": ["Entertainment", "sunnxt"],
  "Sun News": ["News", "sunnxt"],
  "Jaya TV HD": "Entertainment",
  "J Movies": "Movies",
  "Jaya Max": "Music",
  "Sun TV HD": ["Entertainment", "sunnxt"],
  "Jaya Plus": "News",
  "Animal Planet HD Tamil": "Infotainment",

  "Cartoon Network Tamil": "Kids",
  "Chutti TV": "Kids",
  "Disney Channel": ["Kids", "jioplus2"],
  "Sony Yay Tamil": ["Kids", "jioplus2"],
  "Hungama": ["Kids", "jioplus2"],
  "Cartoon Network HD+ Tamil": "Kids",
  "Sonic Tamil": ["Kids", "jioplus2"],
  "Discovery Kids Tamil": "Kids",
  "Nick Tamil": ["Kids", "jioplus2"],
  "Pogo Tamil": "Kids",

  "Movies Now HD": "Movies",
  "MNX HD": "Movies",
  "MN+ HD": "Movies",
  "Vijay Takkar": ["Music", "jioplus2"],
  "Vijay Super HD": ["Movies", "jiostb"],
  "Colors Infinity HD": ["Movies", "jiostb"],
  "Star Movies HD": ["Movies", "jiostb"],
  "Star Movies Select HD": ["Movies", "jiostb"],
  "Colors Tamil HD": ["Entertainment", "jiostb"],
  "Star Vijay HD": ["Entertainment", "jiostb"],
  "Sony Vizha HD": ["Entertainment", "jiostb"],
  "Thanthi One": ["Entertainment", "jioplus2"],
  "Zee Tamil HD": ["Entertainment", "jiostb"],
  "Sony PIX HD": ["Movies", "jiostb"],
  "Kalaignar TV": "Entertainment",
  "Raj TV": "Entertainment",
  "Adithya TV": ["Entertainment", "sunnxt"],
  "Polimer TV": ["Entertainment", "jioplus2"],
  "Vasanth TV": "Entertainment",
  "Vendhar TV": "Entertainment",
  "Peppers TV": "Entertainment",
  "Vaanavil TV": "Entertainment",
  "Puthu Yugam": "Entertainment",
  "Makkal TV": "Entertainment",
  "Suriya TV": "Entertainment",
  "Sirippoli": "Entertainment",
  "KTV HD": ["Movies", "sunnxt"],
  "Roja Movies": "Movies",
  "Tata Play Tamil Classics": "Movies",
  "Sun Life": "Movies",
  "Raj Digital Plus": "Movies",
  "Zee Thirai HD": ["Movies", "jiostb"],
  "Tunes 6": "Music",
  "Sun Music HD": ["Music", "sunnxt"],
  "Raj Musix": "Music",
  "Isaiaruvi": "Music",
  "MK Six": "Music",

  "DD Sports": "Sports",
  "Eurosport HD": "Sports",
  "Star Sports Khel": ["Sports", "jiostb"],

  "Kalaignar Seithigal": "News",
  "News7 Tamil": ["News", "jioplus2"],
  "News J": "News",
  "Win TV": "News",
  "Polimer News": "News",
  "Thanthi TV": ["News", "jioplus2"],
  "Puthiya Thalimurai": ["News", "jioplus2"],
  "Velicham Tv": "News",
  "Raj News 24x7": ["News", "jioplus2"],
  "Sathiyam TV": "News",
  "Madhimugam TV": "News",
  "M Nadu": "News",
  "ABP Nadu": "News",
  "Firstpost": ["News", "jioplus2"],
  "NDTV 24x7": "News",
  "India Today": "News",
  "CNN": "News",
  "Times NOW": "News",
  "Wion": "News",

  "Discovery Turbo": "Infotainment",
  "Discovery Science English": "Infotainment",
  "Discovery HD Tamil": "Infotainment",
  "D Tamil": "Infotainment",
  "History TV18 HD Tamil": ["Infotainment", "jioplus2"],
  "Nat Geo Wild HD": ["Infotainment", "jiostb"],
  "National Geographic HD": ["Infotainment", "jiostb"],
  "Travelxp HD": "Infotainment",
  "Travelxp Tamil": "Infotainment",
  "Sony BBC Earth HD": ["Infotainment", "jiostb"],

  "Sony Ten 1 HD": ["Sports", "sonyliv"],
  "Sony Ten 2 HD": ["Sports", "sonyliv"],
  "Sony Ten 3 HD": ["Sports", "sonyliv"],
  "Sony Ten 4 HD": ["Sports", "sonyliv"],
  "Sony Ten 4": ["Sports", "sonyliv"],
  "Sony Ten 5 HD": ["Sports", "sonyliv"],

  "Star Sports 1 Tamil HD": ["Sports", "jiostb"],
  "Star Sports 2 Tamil HD": ["Sports", "jiostb"],
  "Star Sports 1 HD": ["Sports", "jiostb"],
  "Star Sports 2 HD": ["Sports", "jiostb"],
  "Star Sports Select 1 HD": ["Sports", "jiostb"],
  "Star Sports Select 2 HD": ["Sports", "jiostb"],
  "Unite8 Sports 1 HD": ["Sports", "vzy"],
  "Unite8 Sports 2 HD": ["Sports", "vzy"],

  "Star Vijay Digital": ["Entertainment", "hotstar"],
  "Vijay Super Digital": ["Movies", "hotstar"],
  "Star Sports 1 Tamil Digital": ["Sports", "hotstar"],
  "Star Sports 2 Tamil Digital": ["Sports", "hotstar"],
  "Star Sports 1 Digital": ["Sports", "hotstar"],
  "Star Sports 2 Digital": ["Sports", "hotstar"],
  "Star Sports Select 1 Digital": ["Sports", "hotstar"],
  "Star Sports Select 2 Digital": ["Sports", "hotstar"],
  "Star Sports Khel Digital": ["Sports", "hotstar"]
};


// ---------------- REGEX ----------------

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


// ---------------- M3U PARSER ----------------

function parseM3U(content) {
  const lines = (content || "").split(/\r?\n/);
  const channels = {};

  let buffer = [];

  for (const raw of lines) {
    const line = raw.trim();

    if (!line || line.startsWith("#EXTM3U")) {
      continue;
    }

    if (line.startsWith("#")) {
      buffer.push(line);
      continue;
    }

    let finalBuffer = [...buffer];

    // Extract KODIPROP Cookie if present.

    let cookieValue = null;

    finalBuffer = finalBuffer.filter(tag => {
      if (
        tag.startsWith(
          "#KODIPROP:inputstream.adaptive.stream_headers="
        )
      ) {
        const headerContent = tag.replace(
          "#KODIPROP:inputstream.adaptive.stream_headers=",
          ""
        );

        if (headerContent.startsWith("Cookie=")) {
          cookieValue = headerContent.replace("Cookie=", "");
        }

        return false;
      }

      return true;
    });

    // Extract channel name.

    let name = null;

    for (const tag of finalBuffer) {
      if (tag.startsWith("#EXTINF")) {
        const commaIdx = tag.lastIndexOf(",");

        if (commaIdx !== -1) {
          name = tag.substring(commaIdx + 1).trim();
          break;
        }
      }
    }

    // Store channel.

    if (name) {
      channels[name] = [...finalBuffer, line].join("\n");
    }

    buffer = [];
  }

  return channels;
}


// ---------------- SAFE MATCH ----------------

function safeMatch(requested, data) {
  if (!data) return null;

  // Exact case-insensitive match.

  for (const [key, value] of Object.entries(data)) {
    if (key.toLowerCase() === requested.toLowerCase()) {
      return value;
    }
  }

  // Word-boundary fallback.

  const regex = new RegExp(
    `\\b${escapeRegex(requested)}\\b`,
    "i"
  );

  for (const [key, value] of Object.entries(data)) {
    if (regex.test(key)) {
      return value;
    }
  }

  return null;
}


// ---------------- GROUP TITLE FIX ----------------

function setGroupTitle(content, category) {

  // Remove existing EXTGRP tags.

  content = content.replace(
    /^#EXTGRP:[^\r\n]*(?:\r?\n|$)/gmi,
    ""
  );

  return content.replace(
    /^#EXTINF:[^\r\n]*/m,
    extinf => {
      let fixed = extinf;

      // Remove double-quoted group-title.

      fixed = fixed.replace(
        /\s+group-title\s*=\s*"[^"]*"/gi,
        ""
      );

      // Remove single-quoted group-title.

      fixed = fixed.replace(
        /\s+group-title\s*=\s*'[^']*'/gi,
        ""
      );

      // Remove unquoted group-title.

      fixed = fixed.replace(
        /\s+group-title\s*=\s*[^\s,]+/gi,
        ""
      );

      // Add final group-title.

      fixed = fixed.replace(
        /^#EXTINF:-1/,
        `#EXTINF:-1 group-title="${category}"`
      );

      return fixed;
    }
  );
}


// ---------------- JIOHOTSTAR LIVE EVENTS ----------------

const HOTSTAR_EVENTS_GROUP = "JioHotstar Live Events";

function parseHotstarEvents(content) {
  const events = [];
  let entry = null;

  // Find the EXTINF delimiter outside quoted attributes.

  function splitExtinf(line) {
    let quote = null;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (quote) {
        if (char === quote) {
          quote = null;
        }
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === ",") {
        return [
          line.slice(0, i),
          line.slice(i + 1).trim()
        ];
      }
    }

    return null;
  }

  const groupPattern =
    /\bgroup-title\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s,]+))/i;

  const qualityPattern =
    /^(?:SD|HD|FHD|UHD|QHD|HDR|[248]K|\d{3,4}P)$/i;

  // Remove unwanted text from display metadata.

  const removeCredit = value =>
    value.replace(/@rtxcric\b/gi, "").trim();

  for (const raw of (content || "").split(/\r?\n/)) {
    const line = raw.trim();

    if (!line) continue;

    if (line.startsWith("#EXTINF:")) {
      entry = null;

      const parts = splitExtinf(line);

      if (!parts) continue;

      const [attributes, originalName] = parts;

      const group = attributes.match(groupPattern);

      if (!group) continue;

      // Skip all 30M entries.

      if (/\b30\s*M\b/i.test(originalName)) {
        continue;
      }

      // Accept only 24H entries.

      if (!/\b24\s*H\b/i.test(originalName)) {
        continue;
      }

      // Extract original group-title as event name.

      const eventName = removeCredit(
        group[1] ?? group[2] ?? group[3]
      );

      // Clean original channel name.
      //
      // TAMIL FHD 6Mbps 24H
      // becomes
      // Tamil FHD

      const variant = removeCredit(originalName)

        // Remove bitrate information.

        .replace(
          /\b\d+(?:\.\d+)?\s*[KMG]bps\b/gi,
          ""
        )

        // Remove duration information.

        .replace(
          /\b\d+\s*(?:H|M|S)\b/gi,
          ""
        )

        // Normalize whitespace.

        .trim()
        .split(/\s+/)
        .filter(Boolean)

        // Capitalize language while preserving quality.

        .map(word =>
          qualityPattern.test(word)
            ? word.toUpperCase()
            : word.charAt(0).toUpperCase() +
              word.slice(1).toLowerCase()
        )

        .join(" ");

      if (!eventName || !variant) {
        continue;
      }

      // Construct final channel name.

      const name = `${eventName} - ${variant}`;

      // Replace group-title.

      const fixedAttributes = removeCredit(
        attributes.replace(
          groupPattern,
          `group-title="${HOTSTAR_EVENTS_GROUP}"`
        )
      );

      entry = {
        name,
        lines: [
          `${fixedAttributes}, ${name}`
        ]
      };

      continue;
    }

    // Skip lines belonging to rejected entries.

    if (!entry) {
      continue;
    }

    // Preserve existing playback metadata.

    if (line.startsWith("#")) {

      // Avoid conflicting group information.

      if (!/^#EXTGRP:/i.test(line)) {
        entry.lines.push(line);
      }

      continue;
    }

    // Preserve original stream URL.

    entry.lines.push(line);

    events.push({
      name: entry.name,
      content: entry.lines.join("\n")
    });

    entry = null;
  }

  return events;
}


// ---------------- FETCH SOURCES ----------------

const SERVICE_BOUND_KEYS = new Set(["zee5"]);

async function fetchSources(env) {
  const result = {};

  const sourceUrls = {
    ...SOURCE_URLS,
    jiostb: env.JIOSTB_URL,
    zee5: env.ZEE5_URL
  };

  for (const [key, url] of Object.entries(sourceUrls)) {
    if (!url) continue;

    // Skip the unconfigured placeholder.

    if (url === "YOUR_HOTSTAR_EVENTS_M3U_URL") {
      continue;
    }

    try {
      const headers = {
        "Cache-Control": "no-cache",
        "Pragma": "no-cache",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
          "AppleWebKit/537.36 (KHTML, like Gecko) " +
          "Chrome/159.0.0.0 Safari/537.36"
      };

      // Prevent cached GitHub raw responses.

      const fetchUrl = url.includes(
        "raw.githubusercontent.com"
      )
        ? `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`
        : url;

      const response =
        SERVICE_BOUND_KEYS.has(key) && env.UPSTREAM
          ? await env.UPSTREAM.fetch(fetchUrl, { headers })
          : await fetch(fetchUrl);

      if (
        key === "hotstar_events" &&
        !response.ok
      ) {
        throw new Error(`HTTP ${response.status}`);
      }

      result[key] = await response.text();

      console.log(
        `Downloaded ${key}: ${response.status}`
      );

    } catch (err) {
      console.log(
        `Failed downloading ${key}:`,
        err.toString()
      );

      result[key] = "";
    }
  }

  return result;
}


// ---------------- GIST UPLOAD ----------------

async function uploadToGist(content, env) {
  const response = await fetch(
    `https://api.github.com/gists/${env.GIST_ID}`,
    {
      method: "PATCH",

      headers: {
        Authorization: `token ${env.GIST_TOKEN}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "Cloudflare-Worker"
      },

      body: JSON.stringify({
        files: {
          "playlist.m3u": {
            content
          }
        }
      })
    }
  );

  const text = await response.text();

  console.log(
    "Gist Upload:",
    response.status
  );

  // Do not log the complete playlist or signed stream URLs.

  if (!response.ok) {
    throw new Error(
      `Gist upload failed: ${response.status}`
    );
  }
}


// ---------------- MERGE ----------------

export async function runMerge(env) {

  console.log("Starting playlist merge...");

  // Fetch all sources.

  const files = await fetchSources(env);

  // Parse base playlist.

  const base = parseM3U(files.gist || "");

  // Parse all sources.

  const sources = {
    fancode: parseM3U(files.fancode || ""),
    bexo: parseM3U(files.bexo || ""),
    sonyliv: parseM3U(files.sonyliv || ""),
    sunnxt: parseM3U(files.sunnxt || ""),
    jiotv: parseM3U(files.jiotv || ""),
    local: parseM3U(files.local || ""),
    hotstar: parseM3U(files.hotstar || ""),
    vzy: parseM3U(files.vzy || ""),
    jiostb: parseM3U(files.jiostb || ""),
    zee5: parseM3U(files.zee5 || "")
  };

  console.log(
    `Base playlist channels: ${Object.keys(base).length}`
  );


  // ---------------- WANTED CHANNELS ----------------

  for (const [name, value] of Object.entries(WANTED_MAP)) {

    let category;
    let preferred;

    if (Array.isArray(value)) {
      [category, preferred] = value;
    } else {
      category = value;
      preferred = null;
    }

    let found = null;
    let foundSource = null;


    // Try preferred source first.

    if (preferred && sources[preferred]) {
      found = safeMatch(
        name,
        sources[preferred]
      );

      if (found) {
        foundSource = preferred;
      }
    }


    // Try priority sources.

    if (!found) {
      for (const src of PRIORITY_ORDER) {
        found = safeMatch(
          name,
          sources[src]
        );

        if (found) {
          foundSource = src;
          break;
        }
      }
    }


    // Add or replace channel.

    if (found) {
      const fixed = setGroupTitle(
        found,
        category
      );

      base[name] = fixed;

      console.log(
        `✓ ${name} -> ${foundSource} [${category}]`
      );

    } else {
      console.log(
        `✗ ${name} -> NOT FOUND`
      );
    }
  }


  // ---------------- LOCAL CHANNELS ----------------

  if (sources.local) {
    for (
      const [name, content]
      of Object.entries(sources.local)
    ) {

      const clean = content.replace(
        /group-title="[^"]*"/g,
        ""
      );

      base[`Local_${name}`] = clean.replace(
        "#EXTINF:-1",
        '#EXTINF:-1 group-title="Local Channels"'
      );
    }

    console.log(
      `Added ${Object.keys(sources.local).length} local channels`
    );
  }


  // ---------------- FANCODE ----------------

  if (files.fancode) {
    const fancodeLines = files.fancode
      .split(/\r?\n/)
      .map(x => x.trim())
      .filter(Boolean);

    for (let i = 0; i < fancodeLines.length; i++) {
      const line = fancodeLines[i];

      if (
        line.startsWith("#EXTINF") &&
        i + 1 < fancodeLines.length
      ) {
        const urlLine = fancodeLines[i + 1];

        if (urlLine.startsWith("#")) {
          continue;
        }

        base[`Fancode_${i}`] =
          line + "\n" + urlLine;

        i++;
      }
    }

    console.log("Added Fancode events");
  }


  // ---------------- SONYLIV LIVE EVENTS ----------------

  if (sources.bexo) {
    for (
      const [name, content]
      of Object.entries(sources.bexo)
    ) {

      const clean = content.replace(
        /group-title="[^"]*"/g,
        ""
      );

      base[`SonyLiv_${name}`] = clean.replace(
        "#EXTINF:-1",
        '#EXTINF:-1 group-title="SonyLiv Live Events"'
      );
    }

    console.log("Added SonyLiv live events");
  }


  // ---------------- JIOHOTSTAR LIVE EVENTS ----------------

  if (
    typeof files.hotstar_events === "string" &&
    /^\s*#EXTM3U\b/m.test(files.hotstar_events)
  ) {

    // Remove previously merged JioHotstar events.
    // Prevent expired events and duplicates from accumulating.

    let removedCount = 0;

    for (const [key, content] of Object.entries(base)) {
      if (
        /\bgroup-title\s*=\s*["']JioHotstar Live Events["']/i
          .test(content)
      ) {
        delete base[key];
        removedCount++;
      }
    }

    console.log(
      `Removed ${removedCount} previous JioHotstar events`
    );

    // Parse and transform all valid 24H events.

    const events = parseHotstarEvents(
      files.hotstar_events
    );

    // Add all valid events using unique keys.

    for (const [index, event] of events.entries()) {
      base[`HotstarEvent_${index}_${event.name}`] =
        event.content;
    }

    console.log(
      `Added ${events.length} JioHotstar live events`
    );

  } else {
    console.log(
      "JioHotstar events source unavailable or invalid"
    );
  }


  // ---------------- FINAL PLAYLIST ----------------

  let playlist = "#EXTM3U\n";

  const values = Object.values(base).sort();

  for (const item of values) {
    playlist += item + "\n";
  }

  console.log(
    `Final playlist entries: ${values.length}`
  );

  console.log(
    "Playlist size:",
    new TextEncoder().encode(playlist).length,
    "bytes"
  );


  // ---------------- UPLOAD ----------------

  await uploadToGist(
    playlist,
    env
  );

  console.log(
    "Playlist merge completed successfully"
  );
}
