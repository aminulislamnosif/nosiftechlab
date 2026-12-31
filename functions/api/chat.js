export async function onRequestPost({ request, env }) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8"
  };
  try {
    if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({error:"Cloudflare-এ GEMINI_API_KEY secret যোগ করা হয়নি।"}), {status:503,headers});
    const body = await request.json();
    const message = String(body.message || "").trim();
    if (!message) return new Response(JSON.stringify({error:"প্রশ্ন লিখুন।"}), {status:400,headers});
    if (message.length > 4000) return new Response(JSON.stringify({error:"প্রশ্ন ৪০০০ অক্ষরের মধ্যে রাখুন।"}), {status:413,headers});
    const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
      method:"POST",
      headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},
      body:JSON.stringify({
        system_instruction:{parts:[{text:"You are NOSIF TECH LAB AI, a helpful and accurate assistant. Reply in the language used by the visitor. Prefer clear Bengali when the visitor writes Bengali. Never claim you performed actions you did not perform."}]},
        contents:[{role:"user",parts:[{text:message}]}],
        generationConfig:{temperature:0.7,maxOutputTokens:1200}
      })
    });
    const data = await upstream.json();
    if (!upstream.ok) return new Response(JSON.stringify({error:data?.error?.message || "Gemini API request failed."}), {status:502,headers});
    const answer = data?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim();
    return new Response(JSON.stringify({answer:answer || "দুঃখিত, এখন উত্তর তৈরি করা যাচ্ছে না।"}), {headers});
  } catch {
    return new Response(JSON.stringify({error:"অনুরোধটি সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।"}), {status:500,headers});
  }
}
export async function onRequestOptions() {
  return new Response(null,{status:204,headers:{
    "Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"
  }});
}