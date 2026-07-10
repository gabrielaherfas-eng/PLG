import { Menu, Search, Sparkles } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { NotificationsMenu } from "./NotificationsMenu";
import { Button } from "../ui/primitives";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-canvas/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onMenu}
        aria-label="Open menu"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-2 hover:bg-surface-2 lg:hidden"
      >
        <Menu size={18} />
      </button>

      {/* Search */}
      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          type="text"
          placeholder="Search sales, products, customers…"
          className="h-10 w-full rounded-xl border border-line bg-surface pl-9 pr-16 text-[14px] text-ink placeholder:text-muted focus:border-brand/40 focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-[11px] font-medium text-muted md:inline-flex">
          ⌘K
        </kbd>
      </div>

      <div className="flex-1 sm:hidden" />

      <div className="flex items-center gap-2">
        <Button
          variant="soft"
          size="sm"
          className="hidden sm:inline-flex"
          onClick={() => {
            const el = document.getElementById("upgrade-anchor");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <Sparkles size={15} />
          Upgrade
        </Button>
        <NotificationsMenu />
        <ThemeToggle />
      </div>
    </header>
  );
}
