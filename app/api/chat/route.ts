import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
 try {
  const { messages, character } = await req.json();
  const key = process.env.GROQ_API_KEY;
  if (!key) return NextResponse.json({error:"The site owner needs to add GROQ_API_KEY in the deployment environment."},{status:503});
  if (!Array.isArray(messages) || messages.length===0) return NextResponse.json({error:"No messages provided."},{status:400});
  const system = `You are roleplaying as ${character?.name || "an original character"}. Character role: ${character?.role || ""}. Description: ${character?.desc || ""}. Stay in character, write naturally, do not decide actions for the user, and follow applicable safety rules.`;
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions",{
   method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
   body:JSON.stringify({model:process.env.GROQ_MODEL || "openai/gpt-oss-20b",messages:[{role:"system",content:system},...messages.slice(-24)],temperature:0.85,max_tokens:700})
  });
  const data = await response.json();
  if (!response.ok) return NextResponse.json({error:data?.error?.message || "AI provider request failed."},{status:response.status});
  return NextResponse.json({reply:data.choices?.[0]?.message?.content || "I couldn't form a reply just now."});
 } catch { return NextResponse.json({error:"Invalid request."},{status:400}); }
}