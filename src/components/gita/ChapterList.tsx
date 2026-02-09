import { getChapters } from "@/lib/gita-api";
import type { Chapter } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, BookText } from "lucide-react";
import { Badge } from "../ui/badge";

export default async function ChapterList() {
  const chapters = await getChapters();

  if (!chapters || chapters.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p>Could not load chapters. Please try again later.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {chapters.map((chapter: Chapter) => (
        <Link key={chapter.chapter_number} href={`/chapter/${chapter.chapter_number}/verse/1`} className="group">
          <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:shadow-lg hover:border-primary/50 hover:-translate-y-1">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <Badge variant="secondary">Chapter {chapter.chapter_number}</Badge>
                  <CardTitle className="font-headline mt-2">{chapter.translation}</CardTitle>
                </div>
                <BookText className="w-8 h-8 text-muted-foreground/50" />
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{chapter.summary.en}</CardDescription>
            </CardContent>
            <div className="p-6 pt-0 mt-auto flex justify-end items-center text-sm font-semibold text-primary">
              Read Chapter
              <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
