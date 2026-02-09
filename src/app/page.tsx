import { Header } from "@/components/common/Header";
import { AIGuidance } from "@/components/gita/AIGuidance";
import ChapterList from "@/components/gita/ChapterList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1 container mx-auto py-8 px-4">
        <Tabs defaultValue="read" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 bg-muted/50">
            <TabsTrigger value="read" className="gap-2">
              <BookOpen className="h-4 w-4" />
              Read by Chapter
              </TabsTrigger>
            <TabsTrigger value="guidance" className="gap-2">
              <Sparkles className="h-4 w-4" />
              AI Guidance
            </TabsTrigger>
          </TabsList>
          <TabsContent value="read" className="mt-6">
            <ChapterList />
          </TabsContent>
          <TabsContent value="guidance" className="mt-6">
            <AIGuidance />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>GeetaPath &copy; {new Date().getFullYear()}. All rights reserved.</p>
      </footer>
    </div>
  );
}
