"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Send, Zap, User, RotateCcw, Sparkles } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { TopHeader } from "@/components/top-header"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

const suggestions = [
  "Analyze the competitive landscape for project management tools",
  "What are the biggest market gaps in the CRM space right now?",
  "Build me a 6-month PLG growth strategy for a $2M ARR SaaS",
  "How should I position against a well-funded competitor?",
]

export default function StrategyChatPage() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text.trim(),
    }

    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setIsLoading(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      })

      if (!res.ok) throw new Error("Failed to get response")

      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.text || "I could not generate a response. Please try again.",
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }, [messages, isLoading])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    sendMessage(input)
    setInput("")
  }

  return (
    <AppShell>
      <TopHeader title="Strategy Chat" subtitle="AI-powered strategic advisor" />
      <div className="flex h-[calc(100vh-3.5rem)] flex-col">

        {/* Messages area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6">
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border/60 bg-secondary/50">
                  <Sparkles className="h-6 w-6 text-foreground/70" />
                </div>
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-foreground">Strategy Chat</h2>
                  <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    Ask anything about competitive strategy, market gaps, growth tactics, or SaaS positioning.
                  </p>
                </div>

                <div className="grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="rounded-xl border border-border/50 bg-card/50 px-4 py-3 text-left text-xs leading-relaxed text-muted-foreground transition-all duration-200 hover:border-border hover:bg-card hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl px-6 py-6">
              <div className="flex flex-col gap-6">
                {messages.map((message) => {
                  const isUser = message.role === "user"
                  return (
                    <div key={message.id} className={cn("flex gap-3", isUser && "justify-end")}>
                      {!isUser && (
                        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-foreground">
                          <Zap className="h-3 w-3 text-background" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[80%] rounded-xl px-4 py-3 text-[13px] leading-relaxed",
                          isUser
                            ? "bg-foreground text-background"
                            : "border border-border/40 bg-card/60 text-muted-foreground"
                        )}
                      >
                        {isUser ? (
                          <p>{message.content}</p>
                        ) : (
                          <div
                            className="prose prose-sm prose-invert max-w-none [&_strong]:text-foreground [&_p]:text-muted-foreground [&_li]:text-muted-foreground"
                            dangerouslySetInnerHTML={{ __html: formatMarkdown(message.content) }}
                          />
                        )}
                      </div>
                      {isUser && (
                        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary">
                          <User className="h-3 w-3 text-foreground/70" />
                        </div>
                      )}
                    </div>
                  )
                })}

                {isLoading && (
                  <div className="flex gap-3">
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-foreground">
                      <Zap className="h-3 w-3 text-background" />
                    </div>
                    <div className="flex items-center gap-1.5 rounded-xl border border-border/40 bg-card/60 px-4 py-3">
                      <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground" />
                      <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:150ms]" />
                      <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:300ms]" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="border-t border-border/40 bg-background/80 px-6 py-4 backdrop-blur-xl">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSubmit} className="relative">
              <div className="flex items-end gap-2">
                {messages.length > 0 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 shrink-0 rounded-xl text-muted-foreground hover:text-foreground"
                    onClick={() => setMessages([])}
                    aria-label="Reset conversation"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                )}
                <div className="relative flex-1">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSubmit(e)
                      }
                    }}
                    placeholder="Ask about strategy, competitors, market gaps..."
                    className="w-full resize-none rounded-xl border border-border/60 bg-card/50 px-4 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-border focus:outline-none focus:ring-1 focus:ring-ring/20"
                    rows={1}
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!input.trim() || isLoading}
                    className="absolute bottom-2 right-2 h-7 w-7 rounded-lg bg-foreground p-0 text-background hover:bg-foreground/90 disabled:opacity-30"
                  >
                    <Send className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </form>
            <p className="mt-2 text-center text-[10px] text-muted-foreground/50">
              StrategOS AI may produce inaccurate information. Verify critical strategic decisions independently.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

function formatMarkdown(text: string): string {
  return text
    .replace(/^### (.*$)/gm, "<h3>$1</h3>")
    .replace(/^## (.*$)/gm, "<h2>$1</h2>")
    .replace(/^# (.*$)/gm, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, "<code>$1</code>")
    .replace(/^- (.*$)/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)/s, "<ul>$1</ul>")
    .replace(/\n{2,}/g, "</p><p>")
    .replace(/\n/g, "<br/>")
}
