import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-8", className)}
    >
      <path
        d="M20.2 6L3 11L2.07 7.53C1.79 6.46 2.42 5.37 3.49 5.08L16.05 1.72C17.12 1.43 18.21 2.06 18.5 3.13L19.04 5.14L20.2 6ZM4 11H20V19C20 20.1 19.1 21 18 21H6C4.9 21 4 20.1 4 19V11ZM10 13.5V18.5L15 16L10 13.5Z"
        className="fill-primary"
      />
    </svg>
  );
}