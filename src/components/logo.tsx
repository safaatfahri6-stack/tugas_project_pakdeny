import { cn } from "@/lib/utils";
import { MessageSquareHeart } from "lucide-react";

export function Logo({
  className,
  iconOnly = false,
}: {
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <MessageSquareHeart className="h-8 w-8 text-primary" />
      {!iconOnly && (
        <h1 className="text-2xl font-bold">
          Support<span className="text-primary">Zen</span>
        </h1>
      )}
    </div>
  );
}
