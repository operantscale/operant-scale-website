import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/operantscale-logo.webp"
      alt="OperantScale"
      width={432}
      height={145}
      className={cn("h-11 w-auto object-contain object-left", className)}
    />
  );
}
