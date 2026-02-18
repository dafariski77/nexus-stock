import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg shadow-sm border",
          inverted
            ? "bg-white border-white"
            : "bg-emerald-600 border-emerald-500"
        )}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={inverted ? "text-emerald-600" : "text-white"}
        >
          <path
            d="M3 21V3L9 3L15 15L21 3V21"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
      <span
        className={cn(
          "text-lg font-bold tracking-tight",
          inverted ? "text-white" : "text-zinc-950"
        )}
      >
        NexusStock
      </span>
    </div>
  );
}
