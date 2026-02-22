import { Play } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between px-4 h-14">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Play className="w-4 h-4 text-primary-foreground fill-current" />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">
            VidFlow
          </span>
        </div>
        <p className="text-xs text-muted-foreground">AI Video Hub</p>
      </div>
    </header>
  );
}
