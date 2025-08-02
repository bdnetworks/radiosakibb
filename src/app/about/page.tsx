import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl p-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">About Us</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-lg max-w-none dark:prose-invert">
          <p>
            Welcome to Radio Sakib Reborn, the modern iteration of your favorite online radio station. Our journey began with a simple mission: to share the music we love with a community of listeners around the world.
          </p>
          <p>
            This new platform is built on the latest technology to provide you with a seamless, high-quality listening experience, whether you're on your desktop or on the go. We are dedicated to curating the best playlists, producing engaging content, and connecting with our audience.
          </p>
          <p>
            Thank you for being part of our story. We're excited for what's to come!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
