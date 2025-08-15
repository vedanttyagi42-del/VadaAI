import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama3-8b-8192",    // or "llama3-70b-8192" if you want a smarter model
      messages
    })
  });

  const data = await response.json();
  const reply = data.choices[0].message.content;
  return NextResponse.json({ reply });
}
