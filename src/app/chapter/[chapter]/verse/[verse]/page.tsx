import { Header } from "@/components/common/Header";
import VerseNavigator from "@/components/gita/VerseNavigator";
import { getChapters, getVerse } from "@/lib/gita-api";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";

type VersePageProps = {
  params: {
    chapter: string;
    verse: string;
  };
};

export async function generateMetadata({ params }: VersePageProps) {
  return {
    title: `GeetaPath - Chapter ${params.chapter}, Verse ${params.verse}`,
  };
}

export default async function VersePage({ params }: VersePageProps) {
  const chapterNum = parseInt(params.chapter, 10);
  const verseNum = parseInt(params.verse, 10);

  if (isNaN(chapterNum) || isNaN(verseNum)) {
    notFound();
  }

  const [initialVerse, chapters] = await Promise.all([
    getVerse(chapterNum, verseNum),
    getChapters(),
  ]);

  if (!initialVerse || !chapters || chapters.length === 0) {
     return (
        <div className="flex flex-col min-h-dvh bg-background">
            <Header />
            <main className="flex-1 container mx-auto py-8 px-4 flex items-center justify-center">
                <Card>
                    <CardContent className="pt-6">
                        <p>Could not load verse data. It might not exist or there was a network issue. Please try again.</p>
                    </CardContent>
                </Card>
            </main>
        </div>
     )
  }

  const chapterVerseCounts = chapters.map(c => c.verses_count);

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1 container mx-auto py-8 px-4">
        <VerseNavigator
          initialVerse={initialVerse}
          initialChapter={chapterNum}
          initialVerseNum={verseNum}
          chapterVerseCounts={chapterVerseCounts}
        />
      </main>
    </div>
  );
}
