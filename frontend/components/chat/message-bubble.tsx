import { Message } from ".";
import { Avatar, AvatarFallback } from "../ui/avatar";

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] flex items-start gap-3 ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {!isUser && (
          <Avatar className="h-8 w-8">
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        )}

        <div
          className={`rounded-lg px-4 py-2 shadow-sm border ${
            isUser ? "self-end" : "self-start"
          }`}
          // Use utility classes rather than hard-coded colors. Theme tokens will control appearance.
        >
          <div className="whitespace-pre-wrap text-sm">{message.text}</div>
          <div className="mt-1 text-xs text-foreground">{message.time}</div>
        </div>
      </div>
    </div>
  );
}
