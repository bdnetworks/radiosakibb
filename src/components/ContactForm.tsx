'use client';

import { useRef, FormEvent } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Mail, PartyPopper, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function ContactForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const emailTo = "saakib.com@gmail.com";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    const mailtoLink = `mailto:${emailTo}?subject=${encodeURIComponent(
      `Contact Form: ${subject}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoLink;

    toast({
      title: 'Success!',
      description: 'Your email client has been opened to send the message.',
      action: (
        <div className="p-2 rounded-full bg-background">
          <PartyPopper className="h-5 w-5 text-primary" />
        </div>
      ),
    });
    formRef.current?.reset();
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" placeholder="Your Name" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="your@email.com" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" name="subject" placeholder="What is this about?" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" placeholder="Your message here..." rows={5} required />
      </div>
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button className="w-full" asChild>
          <Link href="https://wa.me/8801711466850" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" />
            Chat on WhatsApp
          </Link>
        </Button>
        <Button type="submit" variant="outline" className="w-full">
            <Mail className="mr-2 h-4 w-4" />
            Send Email
        </Button>
      </div>
    </form>
  );
}
