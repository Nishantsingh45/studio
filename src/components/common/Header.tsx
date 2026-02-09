import Link from "next/link";
import { LotusIcon } from "./LotusIcon";

export function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 border-b">
      <div className="container mx-auto flex items-center justify-center">
        <Link href="/" className="flex items-center gap-3 group">
          <LotusIcon className="h-8 w-8 text-primary group-hover:text-primary/80 transition-colors" />
          <h1 className="text-3xl font-headline font-bold text-foreground tracking-tight">
            GeetaPath
          </h1>
        </Link>
      </div>
    </header>
  );
}
