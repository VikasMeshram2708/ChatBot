import { useEffect, useRef, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export function ChatBox({ onSend }: { onSend: (text: string) => void }) {
  const [chatInput, setChatInput] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = chatInput.trim();
    if (!val) return;
    onSend(val);
    setChatInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-2">
      <Input
        ref={inputRef}
        placeholder="Type a message..."
        value={chatInput}
        onChange={(e) => setChatInput(e.target.value)}
        className="flex-1"
        aria-label="Message input"
      />
      <Button type="submit" aria-label="Send message">
        Ask
      </Button>
    </form>
  );
}
