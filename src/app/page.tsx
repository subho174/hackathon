import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6 py-16">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
          Welcome to <span className="text-gray-700">EchoHub</span>
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl">
          Discover, create, and join community events that match your interests.
          From tech talks to art shows, stay connected in real-time.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/dashboard">Explore Events</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/event/create">Host an Event</Link>
          </Button>
        </div>

        <div className="flex justify-center gap-4 pt-4">
          <Button asChild variant="secondary">
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/sign-up">Sign Up</Link>
          </Button>
        </div>

        <p className="text-sm text-muted-foreground pt-6">
          Join our vibrant community. Built for collaboration, made for everyone.
        </p>
      </div>
    </main>
  );
}
