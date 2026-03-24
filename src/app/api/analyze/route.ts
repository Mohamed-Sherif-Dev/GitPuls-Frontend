import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {
        const data = await req.json()

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "openai/gpt-3.5-turbo", // 👈 غير ده
                messages: [
                    {
                        role: "system",
                        content:
                            "You are a senior developer analyst. Analyze GitHub profiles and provide concise, insightful developer summaries. Be specific, encouraging, and professional. Keep it to 3-4 sentences.",
                    },
                    {
                        role: "user",
                        content: `Analyze this GitHub developer:
Username: ${data.username}
Public Repos: ${data.repos}
Followers: ${data.followers}
Top Languages: ${data.languages}
Notable Projects: ${data.topRepos}
Total Stars: ${data.stars}
Member Since: ${data.memberSince}`,
                    },
                ],
            }),
        })

        const result = await response.json()

        // 🔍 debug مهم
        console.log("AI RESULT:", result)

        if (!response.ok) {
            return NextResponse.json(
                { error: result.error?.message || "AI request failed" },
                { status: 500 }
            )
        }

        const insight =
            result.choices?.[0]?.message?.content ||
            "AI failed to generate insight."

        return NextResponse.json({ insight })
    } catch (error) {
        console.error("AI ERROR:", error)
        return NextResponse.json(
            { error: "Server error in AI analysis" },
            { status: 500 }
        )
    }
}