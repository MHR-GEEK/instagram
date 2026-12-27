// Create By https://t.me/TechMethod | @TribhujBhai

function esc(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const CSS = `
:root{
  --bg:#fdf7fb;
  --surface:#ffffff;
  --surface-soft:#fcf1f8;
  --text:#26142c;
  --muted:#6d5a74;
  --line:#f0dceb;
  --accent:#c13584;
  --accent-soft:#fde8f3;
  --grad:linear-gradient(135deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%);
  --code-bg:#211226;
  --code-fg:#ffd7ec;
  --shadow:0 16px 40px rgba(193,53,132,.10);
  --ok:#0f8a5f;
  --ok-bg:#e7f9f2;
  --err:#c0264c;
  --err-bg:#ffeaf0;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:radial-gradient(circle at 10% 0%,#ffe8f4 0%,transparent 38%),radial-gradient(circle at 90% 10%,#fff1e6 0%,transparent 34%),var(--bg);color:var(--text);line-height:1.55;-webkit-font-smoothing:antialiased}
a{color:var(--accent)}
.wrap{max-width:1040px;margin:0 auto;padding:24px 18px 72px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:8px 0 22px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--text);font-weight:800;font-size:16px}
.brand-mark{width:34px;height:34px;border-radius:11px;background:var(--grad);display:grid;place-items:center;color:#fff;box-shadow:0 8px 18px rgba(220,39,67,.25);flex:0 0 auto}
.nav-links{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.nav-links a{text-decoration:none;color:var(--muted);font-weight:600;font-size:14px;padding:7px 12px;border-radius:10px;transition:.15s}
.nav-links a:hover{background:var(--accent-soft);color:var(--accent)}
.badge{display:inline-flex;align-items:center;gap:6px;background:var(--accent-soft);color:var(--accent);padding:6px 13px;border-radius:999px;font-size:13px;font-weight:700;border:1px solid #f7cde4}
.hero{padding:14px 0 6px}
h1{font-size:clamp(34px,6vw,56px);line-height:1.05;margin:16px 0 12px;letter-spacing:-.025em}
h1 span{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{color:var(--muted);font-size:clamp(15px,2.2vw,17px);max-width:720px;margin:0}
h2{margin:0 0 12px;font-size:22px;letter-spacing:-.015em}
h3{margin:20px 0 10px;font-size:16px}
p{color:var(--muted);line-height:1.65;margin:0 0 12px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:24px;margin-top:22px;box-shadow:var(--shadow)}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.tab{border:1px solid var(--line);background:var(--surface-soft);color:var(--muted);padding:9px 14px;border-radius:12px;font-weight:700;font-size:13.5px;cursor:pointer;transition:.15s}
.tab:hover{border-color:#e4b4d2;color:var(--text)}
.tab.active{background:var(--grad);color:#fff;border-color:transparent;box-shadow:0 8px 18px rgba(220,39,67,.22)}
.controls{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:stretch}
.controls.with-extra{grid-template-columns:1fr 120px 120px auto}
.controls.with-limit{grid-template-columns:1fr 120px auto}
input,select{width:100%;padding:14px 15px;border:1px solid #e9c9de;border-radius:13px;font-size:15px;background:#fff;color:var(--text);outline:none;font-family:inherit}
input:focus,select:focus{border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}
.btn,button.btn{border:0;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:12px 18px;border-radius:13px;font-weight:750;font-size:14px;font-family:inherit;transition:.15s;white-space:nowrap}
.primary{background:var(--grad);color:#fff;box-shadow:0 8px 20px rgba(220,39,67,.22)}
.primary:hover{filter:brightness(1.04);transform:translateY(-1px)}
.primary:disabled{opacity:.65;cursor:wait;transform:none}
.ghost{background:var(--accent-soft);color:#8a1c5c}
.ghost:hover{background:#fad5e9}
.sm{padding:8px 12px;font-size:12.5px;border-radius:10px}
.samples{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px;font-size:13px;color:var(--muted)}
.chip{background:#fff;border:1px solid var(--line);color:var(--text);padding:5px 11px;border-radius:999px;font-size:12.5px;font-weight:600;cursor:pointer}
.chip:hover{border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}
.req-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:var(--code-bg);color:var(--code-fg);padding:10px 14px;border-radius:13px;margin-top:14px;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12.5px;word-break:break-all}
.req-bar span{flex:1 1 220px}
.status{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;font-family:inherit}
.status.ok{background:var(--ok-bg);color:var(--ok)}
.status.err{background:var(--err-bg);color:var(--err)}
.status.loading{background:var(--accent-soft);color:var(--accent)}
.hidden{display:none!important}
.error-box{margin-top:16px;padding:14px 16px;border-radius:14px;background:var(--err-bg);color:var(--err);border:1px solid #f7c0d0;font-weight:600}
.profile-box{margin-top:18px;border:1px solid var(--line);border-radius:18px;padding:20px;background:linear-gradient(180deg,#fff 0%,#fdf7fb 100%)}
.profile-head{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.avatar-ring{width:96px;height:96px;border-radius:50%;padding:3px;background:var(--grad);flex:0 0 auto}
.avatar-ring img{width:100%;height:100%;border-radius:50%;object-fit:cover;background:#fff;border:3px solid #fff;display:block}
.profile-meta{flex:1 1 260px;min-width:0}
.profile-name{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:22px;font-weight:800;margin:0}
.pill{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--accent-soft);color:var(--accent)}
.pill.verified{background:#e7f3ff;color:#1171d8}
.pill.source{background:#f3f0f5;color:#5a4962}
.pill.private{background:#fff3e0;color:#b25d00}
.bio{color:var(--text);white-space:pre-line;margin:8px 0 6px;font-size:14.5px;word-break:break-word}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-top:16px}
.stat{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px;text-align:center}
.stat strong{display:block;font-size:22px;letter-spacing:-.02em;color:var(--text)}
.stat span{font-size:12px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.media-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-top:16px}
.media-card{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column}
.media-thumb{position:relative;aspect-ratio:4/5;background:#f7e9f2;overflow:hidden}
.media-thumb img,.media-thumb video{width:100%;height:100%;object-fit:cover;display:block}
.media-badge{position:absolute;top:10px;left:10px;background:rgba(33,18,38,.78);color:#fff;padding:4px 9px;border-radius:999px;font-size:11px;font-weight:700;backdrop-filter:blur(6px)}
.media-body{padding:12px;display:flex;flex-direction:column;gap:8px;flex:1}
.media-stats{display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px;color:var(--muted);font-weight:600}
.media-cap{font-size:13px;color:var(--text);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}
.media-links{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}
.video-detail{margin-top:18px;display:grid;grid-template-columns:minmax(220px,340px) 1fr;gap:20px;border:1px solid var(--line);border-radius:18px;padding:18px;background:#fff}
.video-preview{border-radius:14px;overflow:hidden;background:#190e1d;aspect-ratio:9/14;max-height:520px}
.video-preview video,.video-preview img{width:100%;height:100%;object-fit:contain;display:block}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.tag{background:var(--surface-soft);color:var(--accent);padding:3px 9px;border-radius:999px;font-size:12px;font-weight:600}
.json-wrap{margin-top:16px}
.json-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;flex-wrap:wrap}
code{background:var(--code-bg);color:var(--code-fg);padding:2px 7px;border-radius:7px;word-break:break-word;font-size:.9em}
pre{background:var(--code-bg);color:var(--code-fg);padding:16px;border-radius:14px;overflow:auto;font-size:12.5px;line-height:1.58;margin:0;max-height:520px}
.table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:8px}
table{width:100%;border-collapse:collapse;min-width:520px}
td,th{padding:11px 10px;border-bottom:1px solid #f7e6f1;text-align:left;vertical-align:top;font-size:14px}
th{color:var(--text);font-weight:750;background:var(--surface-soft)}
.features{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-top:22px}
.feature{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:18px;box-shadow:0 8px 24px rgba(193,53,132,.05)}
.feature strong{display:block;font-size:15px;margin-bottom:6px}
.feature p{font-size:13.5px;margin:0}
.note{margin-top:12px;font-size:13px;color:var(--muted);background:var(--surface-soft);border:1px solid var(--line);padding:11px 14px;border-radius:12px}
.avatar-preview{margin-top:18px;display:flex;align-items:center;gap:20px;flex-wrap:wrap;border:1px solid var(--line);border-radius:18px;padding:20px;background:#fff}
.avatar-preview img{width:160px;height:160px;border-radius:20px;object-fit:cover;border:1px solid var(--line);background:#f7e9f2}
footer{margin-top:38px;padding-top:18px;border-top:1px solid var(--line);color:#8d738b;font-size:14px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
footer a{color:var(--accent);font-weight:700;text-decoration:none}
@media(max-width:740px){
  .controls,.controls.with-extra,.controls.with-limit{grid-template-columns:1fr}
  .video-detail{grid-template-columns:1fr}
  .video-preview{max-height:420px;aspect-ratio:4/5}
  .card{padding:18px;border-radius:18px}
}
`;

function navHtml(active: "home" | "docs"): string {
  return `<nav class="nav">
  <a class="brand" href="/">
    <span class="brand-mark" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
    </span>
    <span>Instagram Info API</span>
  </a>
  <div class="nav-links">
    <a href="/"${active === "home" ? ' style="background:var(--accent-soft);color:var(--accent)"' : ""}>Explorer</a>
    <a href="/docs"${active === "docs" ? ' style="background:var(--accent-soft);color:var(--accent)"' : ""}>Docs</a>
    <a href="/api">JSON Index</a>
    <a href="/api/health">Status</a>
    <a href="https://t.me/TechMethod" target="_blank" rel="noopener">Telegram</a>
  </div>
</nav>`;
}

function guideHtml(origin: string): string {
  const safeOrigin = esc(origin);
  return `
<section class="card" id="guide"><h2>Developer Guide</h2>
<p>Base URL: <code>${safeOrigin}</code> · No sign-up, no API key. Every JSON response ends with a <code>developer</code> block: Tech Method, <a href="https://t.me/TechMethod" target="_blank" rel="noopener">https://t.me/TechMethod</a>, @TribhujBhai.</p>
<h3>Endpoints</h3>
<div class="table-wrap"><table>
<tr><th>Endpoint</th><th>Description</th></tr>
<tr><td><code>GET /</code></td><td>Interactive website + full developer guide</td></tr>
<tr><td><code>GET /docs</code></td><td>Same full developer guide</td></tr>
<tr><td><code>GET /api</code></td><td>Service info + endpoint list</td></tr>
<tr><td><code>GET /api/health</code></td><td>Health check</td></tr>
<tr><td><code>GET /api/info?username=instagram</code></td><td>Full public profile info + recent posts, total videos, latest video/reel and links</td></tr>
<tr><td><code>POST /api/info</code></td><td>Same, JSON body <code>{"username":"instagram"}</code></td></tr>
<tr><td><code>GET /api/profile?username=instagram</code></td><td>Alias of /api/info</td></tr>
<tr><td><code>GET /api/posts?username=instagram&amp;limit=12&amp;type=all</code></td><td>Recent posts with full metadata. <code>type</code>: all, video, reel, image, carousel</td></tr>
<tr><td><code>GET /api/videos?username=instagram&amp;limit=12</code></td><td>Total video count + recent videos, each with its link</td></tr>
<tr><td><code>GET /api/reels?username=instagram&amp;limit=12</code></td><td>Recent reels, each with its reel link</td></tr>
<tr><td><code>GET /api/latest?username=instagram</code></td><td>Latest post, latest video and latest reel (+ URLs)</td></tr>
<tr><td><code>GET /api/video?url=https://www.instagram.com/reel/XXXX/</code></td><td>One video/reel/post link: caption, hashtags, mentions, likes, comments, views/plays, duration, direct <code>video_url</code>, thumbnail, size, date, location, owner, music. Aliases <code>/api/media</code>, <code>/api/post</code>; POST <code>{"url":"..."}</code> and bare shortcode also work</td></tr>
<tr><td><code>GET /api/avatar?username=instagram</code></td><td>Profile picture image (add <code>&amp;download=1</code> to download)</td></tr>
</table></div></section>
<section class="card"><h2>Parameters</h2>
<div class="table-wrap"><table>
<tr><th>Parameter</th><th>Description</th></tr>
<tr><td><code>username</code></td><td>Query or JSON body. Also accepts <code>@name</code> or a full profile URL</td></tr>
<tr><td><code>url</code></td><td>For /api/video: reel/post/TV link or bare shortcode</td></tr>
<tr><td><code>limit</code></td><td>1-50, default 12 (anonymous mode returns only what Instagram gives: latest 6 via embed, 12 via full data)</td></tr>
<tr><td><code>type</code></td><td>For /api/posts: all, video, reel, image, carousel</td></tr>
<tr><td><code>cursor</code></td><td>Next page: pass <code>pagination.next_cursor</code> back as <code>?cursor=</code>. Needs your own sessionid</td></tr>
<tr><td><code>cookie</code></td><td>Optional: your own Instagram <code>sessionid</code> value for full data + pagination. On Vercel you can set env <code>SESSIONID</code> instead</td></tr>
<tr><td><code>download</code></td><td><code>1</code> on /api/avatar = attachment download</td></tr>
</table></div></section>
<section class="card"><h2>Examples</h2>
<h3>cURL</h3><pre>curl "${safeOrigin}/api/info?username=instagram"
curl "${safeOrigin}/api/videos?username=instagram&amp;limit=12"
curl "${safeOrigin}/api/video?url=https://www.instagram.com/reel/DhTF1cXBg-z/"
curl -X POST "${safeOrigin}/api/info" -H "content-type: application/json" -d '{"username":"instagram"}'</pre>
<h3>JavaScript</h3><pre>const res = await fetch("${safeOrigin}/api/info?username=instagram");
const json = await res.json();
console.log(json.data.followers, json.data.latest_video?.url);</pre>
<h3>Python</h3><pre>import requests
data = requests.get("${safeOrigin}/api/info", params={"username": "instagram"}).json()["data"]
print(data["followers"], data["videos"], data["latest_video"])</pre>
</section>
<section class="card"><h2>Response</h2>
<pre>{
  "ok": true,
  "data": {
    "username": "instagram",
    "full_name": "Instagram",
    "followers": 684070356,
    "posts": 8692,
    "videos": 1236,
    "latest_video": { "shortcode": "...", "url": "https://www.instagram.com/reel/.../" },
    "video_links": ["https://www.instagram.com/reel/.../"],
    "is_verified": true,
    "profile_pic_url": "https://scontent...jpg",
    "recent_posts": [ { "shortcode": "...", "url": "https://www.instagram.com/p/.../" } ]
  },
  "developer": {
    "name": "Tech Method",
    "telegram": "https://t.me/TechMethod",
    "username": "@TribhujBhai"
  }
}</pre>
<p style="margin-top:12px">Errors use the same shape: <code>{"ok":false,"error":{"message":"...","status":400},"developer":{...}}</code></p>
</section>
<section class="card"><h2>Notes, limits &amp; errors</h2>
<p>Public data only: private accounts return basic profile fields, not their posts. Anonymous requests use Instagram embed fallback when the full endpoint rate-limits (biography/following/video_url may be null then); setting your own <code>SESSIONID</code> on Vercel gives full data and pagination. Pagination without a session returns HTTP 401 instead of repeating page 1.</p>
<div class="table-wrap"><table><tr><th>Status</th><th>Meaning</th></tr>
<tr><td>400</td><td>Missing or invalid username / video link</td></tr>
<tr><td>401</td><td>Cursor pagination used without a sessionid</td></tr>
<tr><td>404</td><td>User, route or profile picture not found</td></tr>
<tr><td>502</td><td>Instagram could not be reached or is rate-limiting this server</td></tr></table></div>
</section>
<section class="card"><h2>Deploy on Vercel</h2>
<pre>npm install
npx vercel --prod</pre>
<p style="margin-top:12px">Or import this project in the Vercel dashboard (Framework: Other, no build command needed). Optional environment variable: <code>SESSIONID</code> = your own Instagram sessionid cookie value. Local: <code>npx vercel dev</code>.</p>
</section>`;
}

function headHtml(title: string, description: string, origin: string): string {
  const safeTitle = esc(title);
  const safeDesc = esc(description);
  const safeOrigin = esc(origin);
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="description" content="${safeDesc}">
<meta property="og:title" content="${safeTitle}">
<meta property="og:description" content="${safeDesc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${safeOrigin}">
<meta name="theme-color" content="#c13584">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<title>${safeTitle}</title>
<style>${CSS}</style>`;
}

const APP_JS = `
(function(){
  const ORIGIN = location.origin;
  let mode = 'info';
  let lastJsonText = '';
  let lastUrl = ORIGIN + '/api/info?username=instagram';

  const inputEl = document.getElementById('q');
  const typeEl = document.getElementById('typeSel');
  const limitEl = document.getElementById('limitSel');
  const controlsEl = document.getElementById('controls');
  const runBtn = document.getElementById('runBtn');
  const reqUrlEl = document.getElementById('reqUrl');
  const statusEl = document.getElementById('statusBadge');
  const visualEl = document.getElementById('visual');
  const errorEl = document.getElementById('errorBox');
  const jsonWrapEl = document.getElementById('jsonWrap');
  const outEl = document.getElementById('out');
  const samplesEl = document.getElementById('samples');

  function esc(v){
    return String(v == null ? '' : v)
      .replace(/&/g,'&amp;')
      .replace(/</g,'&lt;')
      .replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;')
      .replace(/'/g,'&#39;');
  }
  function safeUrl(u){
    if (!u) return '';
    try {
      const parsed = new URL(String(u), ORIGIN);
      return (parsed.protocol === 'https:' || parsed.protocol === 'http:') ? parsed.href : '';
    } catch { return ''; }
  }
  function fmtNum(n){
    if (typeof n !== 'number' || !Number.isFinite(n)) return '—';
    if (n >= 1e9) return (n/1e9).toFixed(2)+'B';
    if (n >= 1e6) return (n/1e6).toFixed(2)+'M';
    if (n >= 1e3) return (n/1e3).toFixed(1)+'K';
    return String(n);
  }
  function fmtDur(s){
    if (typeof s !== 'number' || !Number.isFinite(s)) return '';
    const m = Math.floor(s/60), r = Math.round(s%60);
    return m ? m+':'+String(r).padStart(2,'0') : r+'s';
  }
  function fmtDate(iso){
    if (!iso) return '';
    try { return new Date(iso).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}); }
    catch { return ''; }
  }
  function copyText(text, btn){
    const done = () => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = old, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done){
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove();
    done();
  }

  function setStatus(kind, label){
    statusEl.className = 'status ' + kind;
    statusEl.textContent = label;
  }

  function updateControls(){
    typeEl.classList.toggle('hidden', mode !== 'posts');
    limitEl.classList.toggle('hidden', !['posts','videos','reels'].includes(mode));
    controlsEl.className = 'controls' + (mode === 'posts' ? ' with-extra' : (['videos','reels'].includes(mode) ? ' with-limit' : ''));
    if (mode === 'video') {
      inputEl.placeholder = 'Paste Instagram reel/post URL or shortcode (e.g. DhTF1cXBg-z)';
      runBtn.textContent = 'Get Media Info';
      samplesEl.innerHTML = '<span>Try:</span>' +
        '<button type="button" class="chip" data-sample="https://www.instagram.com/reel/DhTF1cXBg-z/">Sample Reel</button>' +
        '<button type="button" class="chip" data-sample="DhTF1cXBg-z">Shortcode only</button>';
    } else if (mode === 'avatar') {
      inputEl.placeholder = 'Username, @name, or profile URL (e.g. instagram)';
      runBtn.textContent = 'Load Avatar';
      samplesEl.innerHTML = '<span>Try:</span>' +
        '<button type="button" class="chip" data-sample="instagram">@instagram</button>' +
        '<button type="button" class="chip" data-sample="nasa">@nasa</button>' +
        '<button type="button" class="chip" data-sample="cristiano">@cristiano</button>';
    } else {
      inputEl.placeholder = 'Username, @name, or profile URL (e.g. instagram)';
      runBtn.textContent = mode === 'info' ? 'Get Profile Info' : mode === 'latest' ? 'Get Latest' : 'Fetch Media';
      samplesEl.innerHTML = '<span>Try:</span>' +
        '<button type="button" class="chip" data-sample="instagram">@instagram</button>' +
        '<button type="button" class="chip" data-sample="nasa">@nasa</button>' +
        '<button type="button" class="chip" data-sample="cristiano">@cristiano</button>';
    }
    samplesEl.querySelectorAll('.chip').forEach(ch => {
      ch.addEventListener('click', () => {
        inputEl.value = ch.getAttribute('data-sample') || '';
        runQuery();
      });
    });
  }

  function buildUrl(){
    const val = inputEl.value.trim() || (mode === 'video' ? 'https://www.instagram.com/reel/DhTF1cXBg-z/' : 'instagram');
    if (mode === 'info') return '/api/info?username=' + encodeURIComponent(val);
    if (mode === 'posts') return '/api/posts?username=' + encodeURIComponent(val) + '&limit=' + encodeURIComponent(limitEl.value || '12') + '&type=' + encodeURIComponent(typeEl.value || 'all');
    if (mode === 'videos') return '/api/videos?username=' + encodeURIComponent(val) + '&limit=' + encodeURIComponent(limitEl.value || '12');
    if (mode === 'reels') return '/api/reels?username=' + encodeURIComponent(val) + '&limit=' + encodeURIComponent(limitEl.value || '12');
    if (mode === 'latest') return '/api/latest?username=' + encodeURIComponent(val);
    if (mode === 'video') return '/api/video?url=' + encodeURIComponent(val);
    if (mode === 'avatar') return '/api/avatar?username=' + encodeURIComponent(val);
    return '/api/info?username=' + encodeURIComponent(val);
  }

  function renderMediaCards(items){
    if (!Array.isArray(items) || !items.length) {
      return '<div class="note">No items returned in this mode.</div>';
    }
    return '<div class="media-grid">' + items.map(item => {
      const thumb = safeUrl(item.thumbnail_url || item.display_url);
      const badge = item.is_reel ? 'REEL' : item.is_video ? 'VIDEO' : item.media_type === 'carousel' ? ('CAROUSEL' + (item.children_count ? ' · ' + item.children_count : '')) : 'POST';
      const stats = [];
      if (item.likes !== null && item.likes !== undefined) stats.push('❤ ' + fmtNum(item.likes));
      if (item.comments !== null && item.comments !== undefined) stats.push('💬 ' + fmtNum(item.comments));
      if (item.views !== null && item.views !== undefined) stats.push('▶ ' + fmtNum(item.views));
      if (item.video_duration) stats.push('⏱ ' + fmtDur(item.video_duration));
      const postUrl = safeUrl(item.post_url || item.url);
      const reelUrl = safeUrl(item.reel_url);
      const videoUrl = safeUrl(item.video_url);
      const dt = fmtDate(item.taken_at_iso);
      return '<article class="media-card">' +
        '<div class="media-thumb">' +
          (thumb ? '<img src="' + esc(thumb) + '" alt="' + esc(item.shortcode || 'Instagram media') + '" loading="lazy" referrerpolicy="no-referrer">' : '') +
          '<span class="media-badge">' + esc(badge) + '</span>' +
        '</div>' +
        '<div class="media-body">' +
          (stats.length ? '<div class="media-stats">' + stats.map(s => '<span>' + esc(s) + '</span>').join('') + '</div>' : '') +
          (item.caption ? '<div class="media-cap">' + esc(item.caption) + '</div>' : '') +
          (dt ? '<div style="font-size:12px;color:var(--muted)">' + esc(dt) + '</div>' : '') +
          '<div class="media-links">' +
            (postUrl ? '<a class="btn ghost sm" href="' + esc(postUrl) + '" target="_blank" rel="noopener">Open</a>' : '') +
            (reelUrl && item.is_reel ? '<a class="btn ghost sm" href="' + esc(reelUrl) + '" target="_blank" rel="noopener">Reel</a>' : '') +
            (videoUrl ? '<a class="btn primary sm" href="' + esc(videoUrl) + '" target="_blank" rel="noopener">MP4</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('') + '</div>';
  }

  function renderProfile(d){
    const avatar = safeUrl(d.profile_pic_url_hd || d.profile_pic_url || d.avatar_url);
    const avatarApi = safeUrl(d.avatar_url || ('/api/avatar?username=' + encodeURIComponent(d.username)));
    const ext = safeUrl(d.external_url);
    const profileUrl = safeUrl(d.profile_url);
    const reelsUrl = safeUrl(d.reels_url);
    const badges = [];
    if (d.is_verified) badges.push('<span class="pill verified">✓ Verified</span>');
    if (d.is_private === true) badges.push('<span class="pill private">Private</span>');
    if (d.is_business === true) badges.push('<span class="pill">Business</span>');
    if (d.source) badges.push('<span class="pill source">source: ' + esc(d.source) + '</span>');

    const stats = [
      ['Followers', d.followers_human || fmtNum(d.followers)],
      ['Following', d.following_human || fmtNum(d.following)],
      ['Posts', d.posts_human || fmtNum(d.posts)],
      ['Videos', d.videos_human || fmtNum(d.videos)],
    ];
    if (typeof d.highlights === 'number') stats.push(['Highlights', fmtNum(d.highlights)]);

    return '<div class="profile-box">' +
      '<div class="profile-head">' +
        '<div class="avatar-ring"><img src="' + esc(avatar) + '" alt="' + esc(d.username) + '" referrerpolicy="no-referrer" data-fallback="' + esc(avatarApi) + '"></div>' +
        '<div class="profile-meta">' +
          '<h3 class="profile-name">' + esc(d.full_name || d.username) + ' ' + badges.join(' ') + '</h3>' +
          '<div style="color:var(--muted);font-weight:600;margin-top:2px">@' + esc(d.username) + (d.category ? ' · ' + esc(d.category) : '') + '</div>' +
          (d.biography ? '<div class="bio">' + esc(d.biography) + '</div>' : '') +
          (ext ? '<div><a href="' + esc(ext) + '" target="_blank" rel="noopener" style="font-size:13.5px;font-weight:600">' + esc(ext) + '</a></div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="stats">' + stats.map(([l,v]) => '<div class="stat"><strong>' + esc(v) + '</strong><span>' + esc(l) + '</span></div>').join('') + '</div>' +
      '<div class="actions">' +
        (profileUrl ? '<a class="btn primary sm" href="' + esc(profileUrl) + '" target="_blank" rel="noopener">Open Profile</a>' : '') +
        (reelsUrl ? '<a class="btn ghost sm" href="' + esc(reelsUrl) + '" target="_blank" rel="noopener">Reels Tab</a>' : '') +
        '<a class="btn ghost sm" href="' + esc('/api/avatar?username=' + encodeURIComponent(d.username) + '&download=1') + '">Download Avatar</a>' +
        (d.latest_video?.url ? '<a class="btn ghost sm" href="' + esc(safeUrl(d.latest_video.url)) + '" target="_blank" rel="noopener">Latest Video</a>' : '') +
      '</div>' +
    '</div>' +
    (d.recent_posts?.length ? '<h3 style="margin-top:22px">Recent Posts (' + d.recent_posts.length + ')</h3>' + renderMediaCards(d.recent_posts) : '');
  }

  function renderVideoDetail(d){
    const p = d.post || d.video || {};
    const videoUrl = safeUrl(p.video_url);
    const thumb = safeUrl(p.thumbnail_url || p.display_url);
    const owner = d.owner_detail || p.owner || {};
    const ownerUrl = safeUrl(owner.profile_url || (owner.username ? 'https://www.instagram.com/' + owner.username + '/' : ''));
    const postUrl = safeUrl(p.post_url || p.url);
    const reelUrl = safeUrl(p.reel_url);
    const stats = [
      ['Likes', d.likes_human || fmtNum(p.likes)],
      ['Comments', d.comments_human || fmtNum(p.comments)],
      ['Views', d.views_human || fmtNum(p.views)],
      ['Duration', fmtDur(p.video_duration) || '—'],
    ];
    const tags = [].concat((p.hashtags || []).map(h => '#' + h), (p.mentions || []).map(m => '@' + m));
    return '<div class="video-detail">' +
      '<div class="video-preview">' +
        (videoUrl
          ? '<video controls playsinline preload="metadata" poster="' + esc(thumb) + '"><source src="' + esc(videoUrl) + '" type="video/mp4"></video>'
          : (thumb ? '<img src="' + esc(thumb) + '" alt="' + esc(d.shortcode || 'media') + '" referrerpolicy="no-referrer">' : '')) +
      '</div>' +
      '<div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
          '<span class="pill">' + esc((p.is_reel ? 'REEL' : p.media_type || 'MEDIA').toUpperCase()) + '</span>' +
          '<span class="pill source">shortcode: ' + esc(d.shortcode || p.shortcode || '') + '</span>' +
          (p.taken_at_iso ? '<span style="font-size:12.5px;color:var(--muted)">' + esc(fmtDate(p.taken_at_iso)) + '</span>' : '') +
        '</div>' +
        (owner.username ? '<div style="margin-top:10px;font-weight:750">By <a href="' + esc(ownerUrl) + '" target="_blank" rel="noopener">@' + esc(owner.username) + '</a>' + (owner.is_verified ? ' <span class="pill verified">✓ Verified</span>' : '') + '</div>' : '') +
        (p.caption ? '<div class="bio" style="margin-top:10px">' + esc(p.caption) + '</div>' : '') +
        '<div class="stats">' + stats.map(([l,v]) => '<div class="stat"><strong>' + esc(v) + '</strong><span>' + esc(l) + '</span></div>').join('') + '</div>' +
        (d.music && (d.music.song_name || d.music.artist_name) ? '<div class="note">♫ Audio: <strong>' + esc(d.music.song_name || 'Original audio') + '</strong>' + (d.music.artist_name ? ' · ' + esc(d.music.artist_name) : '') + '</div>' : '') +
        (tags.length ? '<div class="tags">' + tags.slice(0, 18).map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' : '') +
        '<div class="actions">' +
          (videoUrl ? '<a class="btn primary sm" href="' + esc(videoUrl) + '" target="_blank" rel="noopener">Open Direct Video</a>' : '') +
          (reelUrl ? '<a class="btn ghost sm" href="' + esc(reelUrl) + '" target="_blank" rel="noopener">Open Reel</a>' : '') +
          (postUrl ? '<a class="btn ghost sm" href="' + esc(postUrl) + '" target="_blank" rel="noopener">Open Post</a>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderLatest(d){
    const cards = [];
    if (d.latest_post) cards.push(['Latest Post', d.latest_post]);
    if (d.latest_video) cards.push(['Latest Video', d.latest_video]);
    if (d.latest_reel) cards.push(['Latest Reel', d.latest_reel]);
    let html = '<div class="note">Username: <strong>@' + esc(d.username) + '</strong> · Total posts: <strong>' + esc(fmtNum(d.posts_total)) + '</strong> · Total videos: <strong>' + esc(fmtNum(d.videos_total)) + '</strong></div>';
    if (d.note) html += '<div class="note">' + esc(d.note) + '</div>';
    if (cards.length) html += renderMediaCards(cards.map(([, item]) => item));
    return html;
  }

  async function runQuery(){
    const relUrl = buildUrl();
    lastUrl = ORIGIN + relUrl;
    reqUrlEl.textContent = 'GET ' + lastUrl;
    errorEl.classList.add('hidden');
    visualEl.innerHTML = '';
    setStatus('loading', 'Loading...');
    runBtn.disabled = true;

    try {
      if (mode === 'avatar') {
        const res = await fetch(relUrl);
        if (!res.ok) {
          const j = await res.json().catch(() => null);
          const msg = j?.error?.message || ('HTTP ' + res.status);
          errorEl.textContent = msg;
          errorEl.classList.remove('hidden');
          lastJsonText = j ? JSON.stringify(j, null, 2) : msg;
          outEl.textContent = lastJsonText;
          jsonWrapEl.classList.remove('hidden');
          setStatus('err', 'HTTP ' + res.status);
          return;
        }
        const blob = await res.blob();
        const objUrl = URL.createObjectURL(blob);
        const dlUrl = relUrl + '&download=1';
        visualEl.innerHTML = '<div class="avatar-preview">' +
          '<img src="' + esc(objUrl) + '" alt="Profile picture">' +
          '<div>' +
            '<h3 style="margin:0 0 6px">Profile Picture Loaded</h3>' +
            '<p style="margin:0 0 12px">Type: <code>' + esc(blob.type || 'image/jpeg') + '</code> · Size: <code>' + esc(Math.round(blob.size/1024)) + ' KB</code></p>' +
            '<div class="actions">' +
              '<a class="btn primary sm" href="' + esc(dlUrl) + '">Download Avatar</a>' +
              '<a class="btn ghost sm" href="' + esc(relUrl) + '" target="_blank" rel="noopener">Open Image URL</a>' +
            '</div>' +
          '</div>' +
        '</div>';
        jsonWrapEl.classList.add('hidden');
        setStatus('ok', 'HTTP ' + res.status);
        return;
      }

      const res = await fetch(relUrl);
      const data = await res.json();
      lastJsonText = JSON.stringify(data, null, 2);
      outEl.textContent = lastJsonText;
      jsonWrapEl.classList.remove('hidden');

      if (!res.ok || !data.ok) {
        errorEl.textContent = data?.error?.message || ('Request failed (HTTP ' + res.status + ')');
        errorEl.classList.remove('hidden');
        setStatus('err', 'HTTP ' + res.status);
        return;
      }

      setStatus('ok', 'HTTP ' + res.status);
      if (mode === 'info') visualEl.innerHTML = renderProfile(data.data);
      else if (mode === 'posts' || mode === 'videos' || mode === 'reels') {
        const d = data.data;
        visualEl.innerHTML = '<div class="note">Returned <strong>' + esc(d.returned) + '</strong> ' + esc(d.type) + ' item(s) for <strong>@' + esc(d.username) + '</strong> · Total posts: <strong>' + esc(fmtNum(d.posts_total)) + '</strong> · Total videos: <strong>' + esc(fmtNum(d.videos_total)) + '</strong></div>' +
          renderMediaCards(d.items) +
          (d.pagination?.note ? '<div class="note">' + esc(d.pagination.note) + '</div>' : '');
      } else if (mode === 'latest') {
        visualEl.innerHTML = renderLatest(data.data);
      } else if (mode === 'video') {
        visualEl.innerHTML = renderVideoDetail(data.data);
      }
      visualEl.querySelectorAll('img[data-fallback]').forEach(function(img){
        img.addEventListener('error', function(){
          if (img.dataset.fbTried) return;
          img.dataset.fbTried = '1';
          const fb = img.getAttribute('data-fallback');
          if (fb) img.src = fb;
        });
      });
    } catch (e) {
      errorEl.textContent = String(e);
      errorEl.classList.remove('hidden');
      setStatus('err', 'Network error');
    } finally {
      runBtn.disabled = false;
    }
  }

  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      mode = btn.getAttribute('data-mode') || 'info';
      inputEl.value = '';
      updateControls();
      reqUrlEl.textContent = 'GET ' + ORIGIN + buildUrl();
    });
  });

  runBtn.addEventListener('click', runQuery);
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); runQuery(); }
  });
  document.getElementById('copyUrlBtn').addEventListener('click', function(){ copyText(lastUrl, this); });
  document.getElementById('copyJsonBtn').addEventListener('click', function(){ copyText(lastJsonText || outEl.textContent, this); });
  document.getElementById('toggleJsonBtn').addEventListener('click', function(){
    const hidden = outEl.classList.toggle('hidden');
    this.textContent = hidden ? 'Show JSON' : 'Hide JSON';
  });

  updateControls();
})();
`;

export function landingPage(origin: string): string {
  const safeOrigin = esc(origin);
  return `<!doctype html><html lang="en"><head>${headHtml(
    "Instagram Information API — Public Profile Info & Web Explorer",
    "Get public Instagram profile info, follower counts, total videos, latest reels, posts metadata, video/reel details, and profile picture by username or URL.",
    origin,
  )}</head>
<body><main class="wrap">
${navHtml("home")}
<section class="hero">
  <span class="badge">✦ Instagram Information API · Version 1.3.0</span>
  <h1>Any public Instagram profile,<br><span>one clean web app &amp; API.</span></h1>
  <p class="lead">Look up any public username or reel/post URL right here, or call the REST API directly from JavaScript, Python, or cURL. Full name, bio, avatar, followers, following, posts, total videos, latest reel, and detailed media metadata — no sign-up, no API key.</p>
</section>

<section class="card" id="explorer">
  <div class="tabs" role="tablist" aria-label="API Endpoints">
    <button type="button" class="tab active" data-mode="info">Profile Info</button>
    <button type="button" class="tab" data-mode="posts">Posts</button>
    <button type="button" class="tab" data-mode="videos">Videos</button>
    <button type="button" class="tab" data-mode="reels">Reels</button>
    <button type="button" class="tab" data-mode="latest">Latest</button>
    <button type="button" class="tab" data-mode="video">Video / Reel URL</button>
    <button type="button" class="tab" data-mode="avatar">Avatar</button>
  </div>

  <div class="controls" id="controls">
    <input id="q" placeholder="Username, @name, or profile URL (e.g. instagram)" autocomplete="off" spellcheck="false">
    <select id="typeSel" class="hidden" aria-label="Media type">
      <option value="all">All</option>
      <option value="video">Video</option>
      <option value="reel">Reel</option>
      <option value="image">Image</option>
      <option value="carousel">Carousel</option>
    </select>
    <select id="limitSel" class="hidden" aria-label="Limit">
      <option value="6">Limit: 6</option>
      <option value="12" selected>Limit: 12</option>
      <option value="24">Limit: 24</option>
      <option value="50">Limit: 50</option>
    </select>
    <button type="button" class="btn primary" id="runBtn">Get Profile Info</button>
  </div>

  <div class="samples" id="samples"></div>

  <div class="req-bar">
    <span id="reqUrl">GET ${safeOrigin}/api/info?username=instagram</span>
    <span id="statusBadge" class="status ok">Ready</span>
    <button type="button" class="btn ghost sm" id="copyUrlBtn">Copy URL</button>
  </div>

  <div id="errorBox" class="error-box hidden" role="alert"></div>
  <div id="visual"></div>

  <div id="jsonWrap" class="json-wrap hidden">
    <div class="json-head">
      <strong>Raw JSON Response</strong>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn ghost sm" id="toggleJsonBtn">Hide JSON</button>
        <button type="button" class="btn ghost sm" id="copyJsonBtn">Copy JSON</button>
      </div>
    </div>
    <pre id="out"></pre>
  </div>
</section>

<section class="features">
  <div class="feature"><strong>CORS Ready</strong><p>Call every endpoint straight from any frontend website with full preflight support.</p></div>
  <div class="feature"><strong>Auto Fallback</strong><p>Switches cleanly to Instagram's public embed source whenever the full endpoint is blocked.</p></div>
  <div class="feature"><strong>Reel &amp; Video Info</strong><p>Extract captions, hashtags, mentions, views, likes, duration, music, and direct video links.</p></div>
  <div class="feature"><strong>Vercel Serverless</strong><p>Fast edge-friendly deployment with optional <code>SESSIONID</code> for deep pagination.</p></div>
</section>

${guideHtml(origin)}
<footer>
  <span>Developed by Tribhuj Bhai · <a href="https://t.me/TechMethod" target="_blank" rel="noopener">Tech Method</a> · @TribhujBhai</span>
  <span>Public Instagram Data Only · v1.3.0</span>
</footer>
</main>
<script>${APP_JS}</script>
</body></html>`;
}

export function docsPage(origin: string): string {
  return `<!doctype html><html lang="en"><head>${headHtml(
    "Instagram Information API — Developer Guide",
    "Complete API documentation for the Instagram Information API.",
    origin,
  )}</head>
<body><main class="wrap">
${navHtml("docs")}
<section class="hero">
  <span class="badge">✦ Developer Guide · Version 1.3.0</span>
  <h1>Instagram Information <span>API</span></h1>
  <p class="lead">Public profile information by username, plus video/reel link information and avatar proxy.</p>
</section>
${guideHtml(origin)}
<footer>
  <span>Developed by Tribhuj Bhai · <a href="https://t.me/TechMethod" target="_blank" rel="noopener">Tech Method</a> · @TribhujBhai</span>
  <a href="/">← Back to Live Explorer</a>
</footer>
</main></body></html>`;
}
