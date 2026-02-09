import { Header } from "@/components/common/Header";
import { AIGuidance } from "@/components/gita/AIGuidance";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1 container mx-auto py-8 px-4">
        <AIGuidance />
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>GeetaPath &copy; {new Date().getFullYear()}. All rights reserved.</p>
      </footer>
    </div>
  );
}
