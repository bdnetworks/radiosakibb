import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-5xl p-4 py-8">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-headline">Get In Touch</CardTitle>
          <CardDescription className="text-lg">
            We'd love to hear from you. Whether it's feedback, a question, or just a hello!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
                <h3 className="text-2xl font-semibold mb-4 font-headline text-primary">Send us a Message</h3>
                <form className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="your@email.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" placeholder="What is this about?" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Your message here..." rows={5} />
                    </div>
                    <Button type="submit" className="w-full">
                        <Mail className="mr-2 h-4 w-4" />
                        Send Email
                    </Button>
                </form>
                 <div className="my-6 flex items-center">
                    <div className="flex-grow border-t border-muted"></div>
                    <span className="mx-4 flex-shrink text-muted-foreground">OR</span>
                    <div className="flex-grow border-t border-muted"></div>
                </div>
                 <Button variant="outline" className="w-full" asChild>
                    <Link href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Chat on WhatsApp
                    </Link>
                 </Button>
            </div>
            <div className="relative h-full min-h-[400px] rounded-lg overflow-hidden">
                <Image 
                    src="https://picsum.photos/600/800"
                    alt="Contact us"
                    fill
                    className="object-cover"
                    data-ai-hint="telephone booth"
                />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
