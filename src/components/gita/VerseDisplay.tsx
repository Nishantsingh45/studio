import type { Verse } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Separator } from "../ui/separator";

type VerseDisplayProps = {
  verse: Verse;
};

export default function VerseDisplay({ verse }: VerseDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardDescription className="font-headline">
          Chapter {verse.chapter}, Verse {verse.verse}
        </CardDescription>
        <CardTitle className="font-headline text-3xl sm:text-4xl text-primary leading-relaxed text-center py-4">
          {verse.slok}
        </CardTitle>
        <CardDescription className="text-center italic">
          {verse.transliteration}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Separator />
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-headline text-lg">English Translation</AccordionTrigger>
            <AccordionContent className="font-body text-base leading-relaxed">
              {verse.purohit?.et || "Translation not available."}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="font-headline text-lg">Hindi Translation</AccordionTrigger>
            <AccordionContent className="font-body text-base leading-relaxed">
              {verse.rams?.ht || "Translation not available."}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="font-headline text-lg">Explanation</AccordionTrigger>
            <AccordionContent className="font-body text-base leading-relaxed">
              {verse.siva?.ec || "Explanation not available."}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
