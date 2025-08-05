
'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getCourseRecommendation } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Getting Recommendations...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Get Personalized Recommendations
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
          <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Not Sure Where to Start?
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Describe your interests and career goals, and our AI will suggest the perfect courses for you.
          </p>
        </div>
        <div className="mx-auto w-full max-w-2xl">
          <Card>
            <CardContent className="p-6">
              <form action={formAction} className="space-y-4">
                <div className="grid w-full gap-2 text-left">
                  <Label htmlFor="interests">Your Interests & Career Goals</Label>
                  <Textarea
                    id="interests"
                    name="interests"
                    placeholder="e.g., 'I want to become a mobile app developer' or 'I'm interested in cybersecurity and ethical hacking.'"
                    rows={4}
                  />
                  {typeof state.error !== 'string' && state.error?.interests && (
                    <p className="text-sm font-medium text-destructive">{state.error.interests[0]}</p>
                  )}
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>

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
                <div className="prose prose-sm max-w-none text-card-foreground whitespace-pre-wrap">
                    {state.data.recommendations}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
