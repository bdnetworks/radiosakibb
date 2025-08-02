import TagSuggestionClient from "@/components/TagSuggestionClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-8">Create New Post</h1>
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Tag Suggestions</CardTitle>
          <CardDescription>Write your blog post content below. Our AI will analyze the text and suggest relevant tags to improve searchability.</CardDescription>
        </CardHeader>
        <CardContent>
          <TagSuggestionClient />
        </CardContent>
      </Card>
    </div>
  );
}
