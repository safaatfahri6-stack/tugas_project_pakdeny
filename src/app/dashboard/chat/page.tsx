import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { type Message } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { SendHorizonal, User } from "lucide-react";

const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar-1");

const mockMessages: Message[] = [
  {
    id: "1",
    text: "Hello! I'm having an issue with my database connection.",
    timestamp: "10:30 AM",
    sender: "user",
    avatarUrl: userAvatar?.imageUrl || "",
  },
  {
    id: "2",
    text: "Hi there! I'm Jane from Support. I'm sorry to hear you're having trouble. Could you please provide the ticket ID?",
    timestamp: "10:31 AM",
    sender: "agent",
    avatarUrl: "https://picsum.photos/seed/102/100/100",
  },
  {
    id: "3",
    text: "Sure, it's ZEN-8291.",
    timestamp: "10:31 AM",
    sender: "user",
    avatarUrl: userAvatar?.imageUrl || "",
  },
  {
    id: "4",
    text: "Thank you. Let me take a look at the ticket details. One moment please...",
    timestamp: "10:32 AM",
    sender: "agent",
    avatarUrl: "https://picsum.photos/seed/102/100/100",
  },
];

export default function ChatPage() {
  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-8rem)]">
        <h1 className="text-3xl font-bold tracking-tight mb-6">Live Chat</h1>
        <Card className="flex-1 flex flex-col shadow-lg">
        <CardHeader className="flex flex-row items-center gap-4 border-b">
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/102/100/100" alt="Support Agent" data-ai-hint="person face" />
            <AvatarFallback>SA</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">Jane Doe (Support)</p>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              <p className="text-xs text-muted-foreground">Online</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full p-4 sm:p-6">
            <div className="space-y-6">
              {mockMessages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-end gap-3",
                    message.sender === "user" && "justify-end"
                  )}
                >
                  {message.sender === "agent" && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={message.avatarUrl} alt="Avatar" data-ai-hint="person face"/>
                      <AvatarFallback>
                        <User/>
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2.5 text-sm",
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground rounded-br-none"
                        : "bg-muted rounded-bl-none"
                    )}
                  >
                    <p>{message.text}</p>
                    <p className={cn(
                        "text-xs mt-1",
                        message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                    )}>
                        {message.timestamp}
                    </p>
                  </div>
                  {message.sender === "user" && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.avatarUrl} alt="Avatar" data-ai-hint="person face"/>
                      <AvatarFallback><User/></AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t">
          <div className="flex w-full items-center gap-2">
            <Textarea
              placeholder="Type your message..."
              className="flex-1 resize-none"
              rows={1}
            />
            <Button>
              <SendHorizonal className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
