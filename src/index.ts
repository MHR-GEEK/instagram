// Create By https://t.me/TechMethod | @TribhujBhai
import { CORS_HEADERS, fail, humanCount, ok } from "./http";
import { getMediaByUrl, getMediaPage, getProfile, normalizeUsername, type Env, type Post } from "./instagram";
import { docsPage, landingPage } from "./pages";

const VERSION = "1.3.0";

async function readInput(request: Request): Promise<{ username: string | null; cookie?: string; body: any }> {
  const url = new URL(request.url);
  let body: any = {};
  if (request.method === "POST") body = await request.json().catch(() => ({}));
  const raw = url.searchParams.get("username") || url.searchParams.get("user") || body.username || body.user || "";
  return {
    username: normalizeUsername(String(raw)),
    cookie: url.searchParams.get("cookie") || body.cookie || undefined,
    body,
  };
}

function limitOf(request: Request, body: any, fallback: number, max = 50): number {
  const url = new URL(request.url);
  const n = Number(url.searchParams.get("limit") || body.limit || fallback) || fallback;
  return Math.min(max, Math.max(1, Math.floor(n)));
}

function cursorOf(request: Request, body: any): string | undefined {
  const url = new URL(request.url);
  return url.searchParams.get("cursor") || url.searchParams.get("max_id") || body.cursor || body.max_id || undefined;
}

function profileJson(origin: string, p: Awaited<ReturnType<typeof getProfile>>) {
  return {
    ...p,
    followers_human: p.followers !== null ? humanCount(p.followers) : null,
    following_human: p.following !== null ? humanCount(p.following) : null,
    posts_human: p.posts !== null ? humanCount(p.posts) : null,
    videos_human: p.videos !== null ? humanCount(p.videos) : null,
    avatar_url: `${origin}/api/avatar?username=${encodeURIComponent(p.username)}`,
    videos_api_url: `${origin}/api/videos?username=${encodeURIComponent(p.username)}`,
    reels_api_url: `${origin}/api/reels?username=${encodeURIComponent(p.username)}`,
    latest_api_url: `${origin}/api/latest?username=${encodeURIComponent(p.username)}`,
  };
}

async function handleInfo(request: Request, env: Env, origin: string): Promise<Response> {
  const { username, cookie } = await readInput(request);
  if (!username) return fail("Missing or invalid username. Example: /api/info?username=instagram");
  const profile = await getProfile(username, cookie || env.SESSIONID);
  return ok(profileJson(origin, profile));
}

type Kind = "all" | "video" | "reel" | "image" | "carousel";

async function handleMedia(request: Request, env: Env, fixedKind?: Kind): Promise<Response> {
  const { username, cookie, body } = await readInput(request);
  if (!username) return fail("Missing or invalid username. Example: /api/videos?username=instagram");
  const url = new URL(request.url);
  const rawKind = String(url.searchParams.get("type") || body.type || fixedKind || "all").toLowerCase();
  const kind: Kind = (["all", "video", "reel", "image", "carousel"].includes(rawKind) ? rawKind : "all") as Kind;
  const limit = limitOf(request, body, kind === "all" ? 12 : 12);
  const sessionid = cookie || env.SESSIONID;
  const profile = await getProfile(username, sessionid);
  const page = await getMediaPage(profile, kind, limit, cursorOf(request, body), sessionid);
  const links = page.items.map((p: Post) => p.url).filter(Boolean);
  return ok({
    username: profile.username,
    is_private: profile.is_private,
    type: kind,
    posts_total: profile.posts,
    videos_total: profile.videos,
    returned: page.items.length,
    latest: page.items[0] ?? null,
    links,
    items: page.items,
    recent_posts: kind === "all" ? page.items : undefined,
    videos: kind === "video" || kind === "reel" ? page.items : undefined,
    pagination: page.pagination,
    source: profile.source,
  });
}

async function handleLatest(request: Request, env: Env): Promise<Response> {
  const { username, cookie } = await readInput(request);
  if (!username) return fail("Missing or invalid username. Example: /api/latest?username=instagram");
  const sessionid = cookie || env.SESSIONID;
  const profile = await getProfile(username, sessionid);
  let latestVideo = profile.latest_video;
  let latestReel = profile.latest_reel;
  if (!latestVideo && sessionid) {
    const page = await getMediaPage(profile, "video", 1, undefined, sessionid).catch(() => null);
    latestVideo = page?.items[0] ?? null;
    latestReel = latestVideo?.is_reel ? latestVideo : latestReel;
  }
  return ok({
    username: profile.username,
    posts_total: profile.posts,
    videos_total: profile.videos,
    latest_post: profile.latest_post,
    latest_video: latestVideo,
    latest_reel: latestReel,
    latest_post_url: profile.latest_post?.url ?? null,
    latest_video_url: latestVideo?.url ?? null,
    latest_reel_url: latestReel?.reel_url ?? null,
    note: latestVideo
      ? null
      : "No video in the latest posts returned anonymously. Set your own SESSIONID to search deeper pages for the latest video.",
    source: profile.source,
  });
}

async function handleVideo(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  let body: any = {};
  if (request.method === "POST") body = await request.json().catch(() => ({}));
  const input = url.searchParams.get("url") || url.searchParams.get("link") || url.searchParams.get("shortcode") || url.searchParams.get("code") || body.url || body.link || body.shortcode || body.code || "";
  if (!input) return fail("Missing video link. Example: /api/video?url=https://www.instagram.com/reel/XXXX/");
  const cookie = url.searchParams.get("cookie") || body.cookie || undefined;
  const info = await getMediaByUrl(String(input), cookie || env.SESSIONID);
  return ok({
    ...info,
    likes_human: info.post.likes !== null ? humanCount(info.post.likes) : null,
    comments_human: info.post.comments !== null ? humanCount(info.post.comments) : null,
    views_human: info.post.views !== null ? humanCount(info.post.views) : null,
  });
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#f09433"/><stop offset="25%" stop-color="#e6683c"/><stop offset="50%" stop-color="#dc2743"/><stop offset="75%" stop-color="#cc2366"/><stop offset="100%" stop-color="#bc1888"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><rect x="15" y="15" width="34" height="34" rx="10" fill="none" stroke="#fff" stroke-width="4.5"/><circle cx="32" cy="32" r="8.5" fill="none" stroke="#fff" stroke-width="4.5"/><circle cx="42.5" cy="21.5" r="2.7" fill="#fff"/></svg>`;

function normalizePath(pathname: string): string {
  const collapsed = pathname.replace(/\/{2,}/g, "/");
  return collapsed.length > 1 ? collapsed.replace(/\/+$/, "") || "/" : "/";
}

async function handleAvatar(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const { username, cookie } = await readInput(request);
  if (!username) return fail("Missing or invalid username. Example: /api/avatar?username=instagram");
  const profile = await getProfile(username, cookie || env.SESSIONID);
  const pic = profile.profile_pic_url_hd || profile.profile_pic_url;
  if (!pic) return fail("Profile picture not available", 404);
  const img = await fetch(pic, {
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      accept: "image/*,*/*;q=0.8",
    },
  });
  if (!img.ok || !img.body) return fail("Profile picture could not be loaded", 502);
  const headers: Record<string, string> = {
    "content-type": img.headers.get("content-type") || "image/jpeg",
    "cache-control": "public, max-age=3600",
    ...CORS_HEADERS,
  };
  if (url.searchParams.get("download") === "1") {
    headers["content-disposition"] = `attachment; filename="${profile.username}-profile.jpg"`;
  }
  return new Response(img.body, { headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = url.origin;
    const pathname = normalizePath(url.pathname);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
    try {
      switch (pathname) {
        case "/":
          return new Response(landingPage(origin), {
            headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", ...CORS_HEADERS },
          });
        case "/docs":
          return new Response(docsPage(origin), {
            headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", ...CORS_HEADERS },
          });
        case "/favicon.ico":
        case "/favicon.svg":
          return new Response(FAVICON_SVG, {
            headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=604800", ...CORS_HEADERS },
          });
        case "/robots.txt":
          return new Response("User-agent: *\nAllow: /\n", {
            headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400", ...CORS_HEADERS },
          });
        case "/api":
        case "/api/index":
          return ok({
            service: "Instagram Information API",
            version: VERSION,
            endpoints: {
              info: `${origin}/api/info?username=instagram`,
              profile: `${origin}/api/profile?username=instagram`,
              posts: `${origin}/api/posts?username=instagram&limit=12&type=all`,
              videos: `${origin}/api/videos?username=instagram&limit=12`,
              reels: `${origin}/api/reels?username=instagram&limit=12`,
              latest: `${origin}/api/latest?username=instagram`,
              video: `${origin}/api/video?url=https://www.instagram.com/reel/DhTF1cXBg-z/`,
              avatar: `${origin}/api/avatar?username=instagram`,
              health: `${origin}/api/health`,
              docs: `${origin}/docs`,
            },
          });
        case "/api/health":
          return ok({ status: "online", service: "Instagram Information API", version: VERSION });
        case "/api/info":
        case "/api/profile":
          return await handleInfo(request, env, origin);
        case "/api/posts":
          return await handleMedia(request, env, "all");
        case "/api/videos":
          return await handleMedia(request, env, "video");
        case "/api/reels":
          return await handleMedia(request, env, "reel");
        case "/api/latest":
          return await handleLatest(request, env);
        case "/api/video":
        case "/api/media":
        case "/api/post":
          return await handleVideo(request, env);
        case "/api/avatar":
          return await handleAvatar(request, env);
        default:
          return fail("Route not found", 404);
      }
    } catch (e: any) {
      return fail(e?.message || "Internal error", e?.status || 500, e?.detail);
    }
  },
};
