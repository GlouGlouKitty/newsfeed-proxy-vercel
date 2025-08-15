// api/news.js
export default async function handler(req, res) {
  const apiKey = process.env.NEWS_API_KEY; // 你的 NewsAPI Key 会存在 Vercel 环境变量
  const url = new URL("https://newsapi.org/v2/top-headlines");

  // 把前端传来的查询参数透传过去
  Object.entries(req.query || {}).forEach(([k,v]) => {
    if (v) url.searchParams.set(k, v);
  });

  try {
    const r = await fetch(url, {
      headers: { "X-Api-Key": apiKey }
    });
    const data = await r.json();

    // 允许前端访问
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(r.ok ? 200 : r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: e.toString() });
  }
}
