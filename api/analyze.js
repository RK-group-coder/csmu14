// Vercel Serverless Function: /api/analyze
// Securely proxies RAG analysis requests to OpenAI using process.env.OPENAI_API_KEY

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: { message: "Method Not Allowed" } });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: { message: "尚未在 Vercel 後台設定 OPENAI_API_KEY 環境變數" }
    });
  }

  try {
    const { messages, model = "gpt-4o-mini", temperature = 0.2 } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: { message: "Invalid messages payload" } });
    }

    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({ model, temperature, messages })
    });

    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: { message: err.message || "Upstream proxy error" } });
  }
}
