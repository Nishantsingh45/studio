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
import { getGuidanceAction } from "@/lib/actions";
import { Sparkles, Quote, Bot, User, Loader2 } from "lucide-react";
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

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="text-primary" />
          Seek Wisdom for Life's Challenges
        </CardTitle>
        <CardDescription>
          Describe a problem or a situation you are facing, and our AI guide will offer wisdom inspired by the verses of the Bhagavad Gita.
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
                  <FormLabel>Your Situation</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I'm feeling lost in my career and don't know what to do..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Seeking Wisdom...
                </>
              ) : (
                "Get Guidance"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>

      {(isLoading || result) && (
        <CardFooter className="flex-col items-start gap-4 pt-6">
          <Separator />
          {submittedProblem && (
             <div className="w-full p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3 mb-2">
                    <User className="h-5 w-5 text-primary"/>
                    <h3 className="font-headline text-lg">Your Query</h3>
                </div>
                <p className="text-muted-foreground italic">"{submittedProblem}"</p>
             </div>
          )}

          {isLoading && (
            <Card className="w-full bg-transparent border-dashed">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-3">
                        <Bot className="h-6 w-6"/>
                        AI Guide is contemplating...
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="h-4 bg-muted/50 rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-muted/50 rounded w-5/6 animate-pulse"></div>
                    <div className="h-4 bg-muted/50 rounded w-3/4 animate-pulse"></div>
                </CardContent>
            </Card>
          )}

          {result && (
            <Card className="w-full bg-transparent border-dashed">
              <CardHeader>
                 <CardTitle className="font-headline flex items-center gap-3">
                    <Bot className="h-6 w-6"/>
                    A Message of Guidance
                 </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="whitespace-pre-wrap font-body leading-relaxed">{result.guidance}</p>
                
                {result.relevantVerses && result.relevantVerses.length > 0 && (
                  <div className="space-y-2 pt-4">
                     <h4 className="font-headline flex items-center gap-2">
                        <Quote className="h-5 w-5 text-primary"/>
                        Cited Verses
                    </h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {result.relevantVerses.map((verse, index) => (
                        <li key={index}>{verse}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
