import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MessageCircle, Phone, MapPin, Building } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with Radio Bushra. Send us a message, find our address, or connect with us on social media.",
    alternates: {
        canonical: '/contact',
    },
     openGraph: {
        title: 'Contact Us | Radio Bushra',
        description: 'Get in touch with Radio Bushra. Send us a message, find our address, or connect with us on social media.',
    },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-6xl p-4 py-8">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-headline">Get In Touch</CardTitle>
          <CardDescription className="text-lg">
            We'd love to hear from you. Whether it's feedback, a question, or just a hello!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
                <h3 className="text-2xl font-semibold mb-4 font-headline text-primary">Send us a Message</h3>
                <ContactForm />
            </div>
             <div className="space-y-8">
                <div className="relative h-64 w-full rounded-lg overflow-hidden group">
                    <Image 
                        src="https://picsum.photos/600/400"
                        alt="Contact us"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint="telephone booth"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>
                <div>
                    <h3 className="text-2xl font-semibold mb-4 font-headline text-primary">Contact Information</h3>
                    <div className="space-y-4 text-foreground/80">
                         <div className="flex items-start gap-4">
                            <Building className="h-6 w-6 text-primary mt-1"/>
                            <div>
                                <h4 className="font-semibold">Office Address</h4>
                                <p>123 Music Lane, Beat Street, Dhaka, Bangladesh</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="h-6 w-6 text-primary mt-1"/>
                            <div>
                                <h4 className="font-semibold">Mobile Number</h4>
                                <p>+880 123 456 7890</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Mail className="h-6 w-6 text-primary mt-1"/>
                            <div>
                                <h4 className="font-semibold">Email Address</h4>
                                <p>contact@radiobushra.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
