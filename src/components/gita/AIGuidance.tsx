"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { getGuidanceAction, getTTSAction } from "@/lib/actions";
import { Sparkles, Bot, User, Loader2, Mic } from "lucide-react";
import type { ProvideAIPoweredGuidanceOutput } from "@/ai/flows/provide-ai-powered-guidance";
import { Separator } from "../ui/separator";

const guidanceFormSchema = z.object({
  problem: z.string().min(10, "Please describe your situation in at least 10 characters.").max(1000, "Your description must be 1000 characters or less."),
});

type GuidanceFormValues = z.infer<typeof guidanceFormSchema>;

export function AIGuidance() {
  const { toast } = useToast();
  const [result, setResult] = useState<ProvideAIPoweredGuidanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [submittedProblem, setSubmittedProblem] = useState<string>("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [speakingLang, setSpeakingLang] = useState<'en' | 'hi' | null>(null);


  const form = useForm<GuidanceFormValues>({
    resolver: zodResolver(guidanceFormSchema),
    defaultValues: {
      problem: "",
    },
  });

  async function onSubmit(values: GuidanceFormValues) {
    setIsLoading(true);
    setResult(null);
    setSubmittedProblem(values.problem);

    const actionResult = await getGuidanceAction(values.problem);

    if (actionResult.success && actionResult.data) {
      setResult(actionResult.data);
    } else {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: actionResult.error || "Could not get guidance. Please try again.",
      });
    }
    setIsLoading(false);
  }

  async function handleSpeak(text: string, lang: 'en' | 'hi') {
    if (speakingLang) return;
    setSpeakingLang(lang);
    setAudioUrl(null);

    const ttsResult = await getTTSAction(text);

    if (ttsResult.success && ttsResult.data) {
      setAudioUrl(ttsResult.data);
    } else {
      toast({
        variant: "destructive",
        title: "Audio Error",
        description: ttsResult.error || "Could not generate audio. Please try again.",
      });
      setSpeakingLang(null);
    }
  }


  return (
    <div className="max-w-4xl mx-auto">
      <Card className="w-full bg-card/80 backdrop-blur-sm border-2 border-double border-border shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit mb-2 border border-primary/20">
            <Sparkles className="text-primary h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl">Seek the Path of Wisdom</CardTitle>
          <CardDescription className="max-w-2xl mx-auto font-body text-base">
            Describe a problem or situation you face. Our AI guide, inspired by the sacred verses of the Bhagavad Gita, will offer solace and direction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="problem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Your Situation</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I'm feeling lost in my career and don't know what to do..."
                        className="min-h-[120px] bg-background/70 border-border focus:bg-background text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full text-lg font-bold">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Seeking Wisdom...
                  </>
                ) : (
                  "Receive Guidance"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {(isLoading || result) && (
        <div className="mt-8">
          <Separator className="my-6 bg-border/50"/>
          {submittedProblem && (
             <div className="w-full p-4 bg-muted/50 rounded-lg mb-6 border border-dashed">
                <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-primary mt-1"/>
                    <div>
                      <h3 className="font-headline text-lg">Your Humble Query</h3>
                      <p className="text-muted-foreground italic">"{submittedProblem}"</p>
                    </div>
                </div>
             </div>
          )}

          {isLoading && (
            <div className="w-full p-4 bg-muted/50 rounded-lg border border-dashed animate-pulse">
                <div className="flex items-start gap-3">
                    <Bot className="h-6 w-6 text-primary mt-1"/>
                     <div>
                        <h3 className="font-headline text-lg">The Guide is Contemplating...</h3>
                        <div className="space-y-3 mt-2">
                          <div className="h-4 bg-muted rounded w-11/12"></div>
                          <div className="h-4 bg-muted rounded w-5/6"></div>
                          <div className="h-4 bg-muted rounded w-3/4"></div>
                        </div>
                    </div>
                </div>
            </div>
          )}

          {result && (
            <div className="w-full rounded-lg bg-card/80 backdrop-blur-sm border-2 border-double border-border shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Bot className="h-8 w-8 text-primary"/>
                    <CardTitle className="font-headline text-2xl">A Message from the Guide</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="space-y-4 p-4 border-l-4 border-primary/50 bg-muted/30 rounded-r-lg">
                    <h4 className="font-headline text-xl">Guidance</h4>
                    <p className="whitespace-pre-wrap font-body text-base leading-relaxed">{result.guidance}</p>
                    <Button onClick={() => handleSpeak(result.guidance, 'en')} disabled={!!speakingLang} variant="outline" size="sm">
                       {speakingLang === 'en' ? <Loader2 className="animate-spin" /> : <Mic />}
                       Speak
                    </Button>
                  </div>

                   <div className="space-y-4 p-4 border-l-4 border-primary/50 bg-muted/30 rounded-r-lg">
                    <h4 className="font-headline text-xl">मार्गदर्शन (Hindi)</h4>
                    <p className="whitespace-pre-wrap font-body text-base leading-relaxed">{result.guidanceHindi}</p>
                     <Button onClick={() => handleSpeak(result.guidanceHindi, 'hi')} disabled={!!speakingLang} variant="outline" size="sm">
                       {speakingLang === 'hi' ? <Loader2 className="animate-spin" /> : <Mic />}
                       बोलें
                    </Button>
                  </div>
                </CardContent>
            </div>
          )}
        </div>
      )}

      {audioUrl && (
        <audio src={audioUrl} autoPlay onEnded={() => { setAudioUrl(null); setSpeakingLang(null); }} />
      )}
    </div>
  );
}
