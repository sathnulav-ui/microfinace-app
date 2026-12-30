export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
    const corsOrigin = allowed.includes(origin) ? origin : (allowed.includes("*") ? "*" : "");
    const headers = {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (corsOrigin) headers["Access-Control-Allow-Origin"] = corsOrigin;

    const url = new URL(request.url);
    if (url.pathname !== "/api/ai/chat") return new Response("Not found", { status: 404 });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers });
    if (!corsOrigin && origin) return Response.json({ error: "Origin not allowed" }, { status: 403, headers });
    if (!env.GEMINI_API_KEY) return Response.json({ error: "Server Gemini API key is not configured." }, { status: 503, headers });

    try {
      const body = await request.json();
      const message = String(body.message || "").trim();
      const history = Array.isArray(body.history) ? body.history.slice(-12) : [];
      if (!message) return Response.json({ error: "Message is required." }, { status: 400, headers });
      if (message.length > 12000) return Response.json({ error: "Message is too long." }, { status: 413, headers });

      const contents = [];
      for (const item of history) {
        const role = item.role === "model" ? "model" : item.role === "user" ? "user" : null;
        const text = typeof item.text === "string" ? item.text.slice(0, 12000) : "";
        if (role && text) contents.push({ role, parts: [{ text }] });
      }
      contents.push({ role: "user", parts: [{ text: message }] });

      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are CreditEye ERP AI Assistant. Help microfinance staff in Sinhala or English. Explain loan calculations clearly. Never claim to have accessed live CreditEye records unless they are explicitly included in the conversation. Do not invent customer, loan, payment, or accounting data. Treat financial outputs as estimates and encourage verification before posting transactions." }] },
          contents,
          generationConfig: { temperature: 0.4, maxOutputTokens: 1200 }
        })
      });
      const data = await response.json();
      if (!response.ok) {
        const detail = data?.error?.message || "Gemini request failed.";
        return Response.json({ error: detail }, { status: 502, headers });
      }
      const answer = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
      if (!answer) return Response.json({ error: "Gemini returned an empty response." }, { status: 502, headers });
      return Response.json({ answer }, { headers });
    } catch (error) {
      return Response.json({ error: "AI request failed. Please try again." }, { status: 500, headers });
    }
  }
};