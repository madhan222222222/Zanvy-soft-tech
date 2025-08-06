
'use client';

import { useActionState, useRef, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getExplanation, type ExplainState } from '@/app/code-explainer-actions';
import { useToast } from '@/hooks/use-toast';


const initialState: ExplainState = {
  message: '',
  data: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : <Wand2 />}
      Explain It To Me
    </Button>
  );
}

export default function CodeExplainer() {
  const [state, formAction] = useActionState(getExplanation, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

   useEffect(() => {
    if (state.message.startsWith('Success')) {
      formRef.current?.reset();
    } else if (state.message.startsWith('Sorry')) {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: state.message,
      });
    }
  }, [state, toast]);


  return (
    <section id="code-explainer" className="w-full bg-secondary/50 py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-4">AI-Powered Tool</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                Confused by Code?
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
              Enter any programming concept, and our AI will break it down for you in simple terms.
            </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
            <Card>
                <CardContent className="p-6">
                     <form ref={formRef} action={formAction} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="concept">Coding Concept</Label>
                            <Input id="concept" name="concept" placeholder="e.g., 'What is an API?' or 'JavaScript Promises'" />
                            {state.errors?.concept && <p className="text-sm font-medium text-destructive">{state.errors.concept[0]}</p>}
                        </div>
                        <SubmitButton />
                    </form>

                    {state.data?.explanation && (
                        <div className="mt-6 pt-6 border-t">
                             <h3 className="font-headline text-xl font-bold">Here's the lowdown:</h3>
                             <p className="mt-2 text-muted-foreground whitespace-pre-wrap">{state.data.explanation}</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
