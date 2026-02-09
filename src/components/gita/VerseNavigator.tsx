"use client";

import type { Verse } from "@/lib/types";
import { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getVerse } from "@/lib/gita-api";
import VerseDisplay from "./VerseDisplay";
import VerseSkeleton from "./VerseSkeleton";
import { Button } from "../ui/button";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";
import Link from "next/link";

type VerseNavigatorProps = {
  initialVerse: Verse;
  initialChapter: number;
  initialVerseNum: number;
  chapterVerseCounts: number[];
};

export default function VerseNavigator({
  initialVerse,
  initialChapter,
  initialVerseNum,
  chapterVerseCounts,
}: VerseNavigatorProps) {
  const [currentVerse, setCurrentVerse] = useState<Verse>(initialVerse);
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const totalChapters = chapterVerseCounts.length;

  useEffect(() => {
    setCurrentVerse(initialVerse);
  }, [initialVerse]);

  const navigateToVerse = (chapter: number, verse: number) => {
    if (isLoading || isPending) return;
    setIsLoading(true);
    
    startTransition(async () => {
      const newUrl = `/chapter/${chapter}/verse/${verse}`;
      router.push(newUrl, { scroll: false });
      const newVerseData = await getVerse(chapter, verse);
      if (newVerseData) {
        setCurrentVerse(newVerseData);
      }
      setIsLoading(false);
    });
  };

  const handlePrev = () => {
    let prevChapter = initialChapter;
    let prevVerse = initialVerseNum - 1;

    if (prevVerse < 1) {
      prevChapter = initialChapter - 1;
      if (prevChapter < 1) {
        // No previous verse before 1.1
        return;
      }
      prevVerse = chapterVerseCounts[prevChapter - 1];
    }
    navigateToVerse(prevChapter, prevVerse);
  };

  const handleNext = () => {
    let nextChapter = initialChapter;
    let nextVerse = initialVerseNum + 1;
    
    if (nextVerse > chapterVerseCounts[initialChapter - 1]) {
      nextChapter = initialChapter + 1;
      if (nextChapter > totalChapters) {
        // No next verse after last verse of last chapter
        return;
      }
      nextVerse = 1;
    }
    navigateToVerse(nextChapter, nextVerse);
  };
  
  const isFirstVerse = initialChapter === 1 && initialVerseNum === 1;
  const isLastVerse = initialChapter === totalChapters && initialVerseNum === chapterVerseCounts[totalChapters - 1];


  return (
    <div className="max-w-3xl mx-auto space-y-6">
       <div className="flex justify-between items-center gap-4">
        <Button onClick={handlePrev} disabled={isFirstVerse || isLoading || isPending} variant="outline">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
            <Link href="/"><Home className="h-4 w-4 mr-2"/> Home</Link>
        </Button>
        <Button onClick={handleNext} disabled={isLastVerse || isLoading || isPending} variant="outline">
          Next
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>

      {isLoading || isPending ? <VerseSkeleton /> : <VerseDisplay verse={currentVerse} />}

    </div>
  );
}
