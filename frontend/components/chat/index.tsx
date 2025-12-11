"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sparkles } from "lucide-react";
import { ChatBox } from "./chat-box";
import { MessageBubble } from "./message-bubble";

export type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  time?: string;
};

export default function ChatSection() {
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "1",
      role: "assistant",
      text: "Hi — I’m your CLI-style assistant in the browser. Ask me anything.",
      time: new Date().toLocaleTimeString(),
    },
  ]);

  const addMessage = (m: Message) => setMessages((s) => [...s, m]);

  return (
    <section className="container mx-auto max-w-4xl px-4 py-10">
      <Card className="flex flex-col h-[90vh]">
        <CardHeader className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="/avatar.png" alt="assistant" />
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg sm:text-xl font-semibold">
                ChatGPT Pro
              </CardTitle>
              <div className="text-sm text-muted-foreground">
                Fast. Lightweight. Terminal-friendly.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
        </CardHeader>

        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full">
            <div className="flex flex-col gap-4 p-4">
              {messages.map((m) => (
                <MessageBubble key={m.id} message={m} />
              ))}
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter>
          <ChatBox
            onSend={(text) => {
              const userMsg: Message = {
                id: String(Date.now()),
                role: "user",
                text,
                time: new Date().toLocaleTimeString(),
              };

              addMessage(userMsg);

              // Placeholder assistant reply to keep UI responsive. Replace with real API call.
              setTimeout(() => {
                addMessage({
                  id: String(Date.now() + 1),
                  role: "assistant",
                  text: `I received: ${text}`,
                  time: new Date().toLocaleTimeString(),
                });
              }, 700);
            }}
          />
        </CardFooter>
      </Card>
    </section>
  );
}
