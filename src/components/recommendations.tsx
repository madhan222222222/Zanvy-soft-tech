
'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getCourseRecommendation } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from './ui/textarea';

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Thinking...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-5 w-5" />
          Generate My Path
        </>
      )}
    </Button>
  );
}

export default function Recommendations() {
  const [state, formAction] = useActionState(getCourseRecommendation, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof state.error === 'string') {
        toast({
            variant: "destructive",
            title: "An error occurred",
            description: state.error
        })
    }
  }, [state.error, toast])

  return (
    <section id="recommendations" className="w-full bg-secondary/50 py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
           <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
            AI Assistant
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Let Our AI Guide You
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Tell our AI about your passions and ambitions, and get a custom-made course plan in seconds.
          </p>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <div className="relative">
             <Card>
                <CardContent className="p-6">
                  <form action={formAction} className="space-y-4">
                    <div className="grid w-full gap-2 text-left">
                      <Label htmlFor="interests">Your Interests & Career Goals</Label>
                      <div className="relative">
                         <Wand2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Textarea
                          id="interests"
                          name="interests"
                          placeholder="e.g., 'I want to build web apps and learn about cloud computing.'"
                          rows={4}
                          className="pl-10"
                        />
                      </div>
                      {typeof state.error !== 'string' && state.error?.interests && (
                        <p className="text-sm font-medium text-destructive">{state.error.interests[0]}</p>
                      )}
                    </div>
                    <SubmitButton />
                  </form>
                </CardContent>
              </Card>
          </div>

          {state.data && (
            <Card className="mt-8 text-left animate-in fade-in-50 duration-500">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary"/>
                        Your Personalized Recommendations
                    </CardTitle>
                    <CardDescription>
                        Based on your input, here are some courses we think you'll love.
                    </CardDescription>
                </CardHeader>
              <CardContent>
                <div
                  className="prose prose-sm max-w-none text-card-foreground"
                  dangerouslySetInnerHTML={{ __html: state.data.recommendations.replace(/### (.*)/g, '<h3>$1</h3>').replace(/\* (.*)/g, '<li>$1</li>').replace(/(\r\n|\n|\r)/gm, "<br>")  }}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
