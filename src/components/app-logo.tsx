import { cn } from "@/lib/utils";

export function AppLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-primary", className)}
    >
      <rect width="40" height="40" rx="8" fill="currentColor" fillOpacity="0.1"/>
      <path d="M20 13V27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 20H27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <g transform="translate(17, 23.5) scale(0.4)">
        <text x="0" y="0" fill="currentColor" fontSize="10" fontFamily="sans-serif" textAnchor="middle" dominantBaseline="central" fontWeight="bold">AsistAI</text>
      </g>
    </svg>
  );
}
