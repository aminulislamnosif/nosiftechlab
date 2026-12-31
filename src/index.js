export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat" && request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }
    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        if (!env.GEMINI_API_KEY) return json({ error: "Cloudflare Secret GEMINI_API_KEY সেট করা নেই।" }, 503);
        const body = await request.json();
        const message = String(body.message || "").trim();
        if (!message) return json({ error: "প্রশ্ন লিখুন।" }, 400);
        if (message.length > 4000) return json({ error: "প্রশ্নটি ৪০০০ অক্ষরের মধ্যে রাখুন।" }, 413);
        const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: "You are NOSIF TECH LAB AI, a helpful and accurate assistant. Reply in the language used by the visitor. Prefer clear Bengali when the visitor writes Bengali. Never claim you performed actions you did not perform." }] },
            contents: [{ role: "user", parts: [{ text: message }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
          })
        });
        const data = await upstream.json();
        if (!upstream.ok) return json({ error: data?.error?.message || "Gemini API request failed." }, 502);
        const answer = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
        return json({ answer: answer || "দুঃখিত, এখন উত্তর তৈরি করা যাচ্ছে না।" });
      } catch {
        return json({ error: "অনুরোধটি সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।" }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
function corsHeaders() {
  return { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...corsHeaders(), "Content-Type": "application/json; charset=utf-8" } });
}