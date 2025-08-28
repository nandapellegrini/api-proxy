// api/stories.js
export default async function handler(req, res) {
  // Allow CodeSandbox (replace * with your sandbox URL if you prefer stricter CORS)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  const upstreamRes = await fetch(`${process.env.ORIGIN_BASE}/stories`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.ORIGIN_TOKEN}`,
    },
  });

  const text = await upstreamRes.text();
  res
    .status(upstreamRes.status)
    .setHeader("Content-Type", "application/json")
    .send(text);
}
