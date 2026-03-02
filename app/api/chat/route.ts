export const maxDuration = 60

const SYSTEM_PROMPT = `You are StrategOS AI, an elite strategic intelligence advisor for SaaS founders and operators. You have deep expertise in competitive analysis, market gap analysis, growth strategy, strategic risk assessment, and SaaS metrics. Always provide actionable, specific advice. If asked about something outside SaaS strategy, politely redirect.`

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const formattedMessages = messages.map((m: { role: string; content: string }) => ({
      role: m.role,
      content: m.content,
    }))

    // Dynamic import to avoid build-time crash if package isn't installed yet
    let generateText: typeof import("ai")["generateText"]
    try {
      const aiModule = await import("ai")
      generateText = aiModule.generateText
    } catch {
      return Response.json({
        text: "The AI module is still loading. Please refresh the page and try again in a moment.",
      })
    }

    const result = await generateText({
      model: "openai/gpt-4o-mini",
      system: SYSTEM_PROMPT,
      messages: formattedMessages,
    })

    return Response.json({ text: result.text })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return Response.json(
      { text: "Sorry, I encountered an error processing your request. Please try again." },
      { status: 500 }
    )
  }
}
