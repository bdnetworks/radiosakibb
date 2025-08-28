'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleSongRequest } from '@/app/actions';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Send, LoaderCircle, PartyPopper, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const initialState = {
  message: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Send Request
        </>
      )}
    </Button>
  );
}

export default function SongRequestForm() {
  const [state, formAction] = useFormState(handleSongRequest, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      toast({
        title: 'Success!',
        description: state.message,
        action: (
          <div className="p-2 rounded-full bg-background">
            <PartyPopper className="h-5 w-5 text-primary" />
          </div>
        )
      });
      formRef.current?.reset();
    }
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Your Name</Label>
        <Input id="name" name="name" placeholder="Your Name" required/>
      </div>
      <div className="space-y-2">
        <Label htmlFor="song">Song Title</Label>
        <Input id="song" name="song" placeholder="e.g., Bohemian Rhapsody" required/>
      </div>
      <div className="space-y-2">
        <Label htmlFor="artist">Artist Name</Label>
        <Input id="artist" name="artist" placeholder="e.g., Queen" required/>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Dedication / Message (Optional)</Label>
        <Textarea id="message" name="message" placeholder="Your message here..." rows={5} />
      </div>
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <SubmitButton />
        <Button variant="outline" className="w-full" asChild>
            <Link href="https://wa.me/8801234567890" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Request on WhatsApp
            </Link>
        </Button>
      </div>
    </form>
  );
}
