import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

// The top of every page except the home page: the way home on the left, the theme button on the right.
export default function SiteBar({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <a href="/" className="flex w-fit items-center gap-3 font-display text-lg font-bold">
        <Image src="/images/goose.webp" alt="" width={603} height={908} className="relative -mb-2.5 mt-3 h-16 w-auto" />
        Gusak Lab
      </a>
      <ThemeToggle />
    </div>
  );
}
