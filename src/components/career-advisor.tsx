
'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getCareerAdvice } from '@/app/career-actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
          Get Advice
        </>
      )}
    </Button>
  );
}

export default function CareerAdvisor() {
  const [state, formAction] = useActionState(getCareerAdvice, initialState);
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
            AI Career Advisor
          </div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Let Our AI Guide Your Next Step
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Describe your career goal, and our AI will provide you with a piece of advice and a motivational quote to inspire you.
          </p>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <div className="relative">
             <Card>
                <CardContent className="p-6">
                  <form action={formAction} className="space-y-4">
                    <div className="grid w-full gap-2 text-left">
                      <Label htmlFor="goal">Your Career Goal</Label>
                      <div className="relative">
                         <Wand2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Textarea
                          id="goal"
                          name="goal"
                          placeholder="e.g., 'I want to become a senior software engineer in the next 5 years.'"
                          rows={4}
                          className="pl-10"
                        />
                      </div>
                      {typeof state.error !== 'string' && state.error?.goal && (
                        <p className="text-sm font-medium text-destructive">{state.error.goal[0]}</p>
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
                        Your Personalized Advice
                    </CardTitle>
                </CardHeader>
              <CardContent className="space-y-4">
                 <div>
                    <h3 className="font-semibold text-lg mb-2">Advice:</h3>
                    <p className="text-muted-foreground">{state.data.advice}</p>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-2">Quote:</h3>
                    <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                       "{state.data.quote}"
                    </blockquote>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
