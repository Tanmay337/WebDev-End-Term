export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { message } = req.body || {};
    if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Message is required" });
    }

    if (message.length > 500) {
        return res.status(400).json({ error: "Message exceeds 500 characters" });
    }

    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: "Server API key not configured" });
    }

    try {
        const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                max_tokens: 120,
                messages: [
                    {
                        role: "system",
                        content: "You are a concise task helper for Tanmay's app. Answer in at most 3 sentences."
                    },
                    {
                        role: "user",
                        content: message.trim()
                    }
                ]
            })
        });

        if (!aiRes.ok) {
            return res.status(502).json({ error: "AI service error" });
        }

        const data = await aiRes.json();
        return res.status(200).json({ reply: data.choices[0].message.content });
    } catch {
        return res.status(500).json({ error: "Request failed safely" });
    }
}
