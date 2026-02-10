import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send, Bot, User } from "lucide-react";
import { motion } from "framer-motion";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const initialMessages: Message[] = [
  { id: 1, role: "assistant", content: "Hello! I'm your AI Education Helper 🎓 I can help you with study tips, explain concepts, and provide academic guidance. What would you like to know?" },
];

const responses: Record<string, string> = {
  study: "Here are some effective study tips:\n\n1. **Pomodoro Technique** — Study for 25 minutes, break for 5\n2. **Active Recall** — Test yourself instead of re-reading\n3. **Spaced Repetition** — Review material at increasing intervals\n4. **Mind Maps** — Visualize connections between concepts\n5. **Teach Others** — Explaining helps solidify understanding",
  stress: "Managing academic stress is important:\n\n- **Take regular breaks** during study sessions\n- **Exercise** regularly to boost mood\n- **Sleep well** — 7-8 hours is essential\n- **Talk to someone** — a friend, teacher, or counselor\n- **Set realistic goals** — break large tasks into smaller ones\n\nRemember, it's okay to ask for help! 💚",
  attendance: "Attendance matters because:\n\n- Regular attendance correlates with **better grades**\n- You miss important **explanations and discussions**\n- Many courses have **minimum attendance requirements**\n- It helps build a **consistent routine**\n\nIf you're struggling with attendance, try setting alarms and finding a study buddy!",
  exam: "Exam preparation strategies:\n\n1. Start **early** — avoid last-minute cramming\n2. Make a **study schedule** and stick to it\n3. Practice with **past papers**\n4. Focus on **understanding**, not memorizing\n5. Stay **hydrated** and eat well\n6. Get a good night's **sleep** before the exam\n\nYou've got this! 💪",
  default: "That's a great question! While I'm a demo chatbot, here's what I suggest:\n\n- Break down complex problems into smaller parts\n- Use online resources like Khan Academy or Coursera\n- Don't be afraid to ask your teachers for help\n- Form study groups with classmates\n\nIs there anything specific you'd like to know about?",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("study") || lower.includes("learn") || lower.includes("tip")) return responses.study;
  if (lower.includes("stress") || lower.includes("anxious") || lower.includes("mental")) return responses.stress;
  if (lower.includes("attendance") || lower.includes("absent")) return responses.attendance;
  if (lower.includes("exam") || lower.includes("test") || lower.includes("prepare")) return responses.exam;
  return responses.default;
}

export default function AIChatbox() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response: Message = { id: Date.now() + 1, role: "assistant", content: getResponse(input) };
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <Card className="shadow-card h-[calc(100vh-10rem)] flex flex-col">
        <CardHeader className="border-b shrink-0">
          <CardTitle className="font-display flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-accent" /> AI Education Helper
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-auto p-4 space-y-4">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                msg.role === "assistant" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
              }`}>
                {msg.role === "assistant" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>
              <div className={`rounded-2xl px-4 py-3 max-w-[80%] text-sm whitespace-pre-wrap ${
                msg.role === "assistant" ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-2xl bg-muted px-4 py-3 text-sm text-muted-foreground">
                Thinking...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </CardContent>
        <div className="border-t p-4 flex gap-2">
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Ask about study tips, exam prep, stress management..."
            className="flex-1"
          />
          <Button onClick={sendMessage} size="icon" disabled={!input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
