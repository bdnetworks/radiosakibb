import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusSquare } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-8">Admin Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Admin!</CardTitle>
          <CardDescription>This is your control center for Radio Sakib Reborn.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">From here, you can manage posts, view analytics, and configure site settings.</p>
          <Button asChild>
            <Link href="/admin/new-post">
              <PlusSquare className="mr-2 h-4 w-4" />
              Create a New Post
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
