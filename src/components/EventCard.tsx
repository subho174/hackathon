'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface EventCardProps {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category?: string;
}

export function EventCard({
  id,
  title,
  description,
  date,
  location,
  category,
}: EventCardProps) {
  return (
    <Card className="bg-card shadow border">
      <CardHeader className="text-xl font-semibold">{title}</CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-muted-foreground">{date} — {location}</p>
        {category && <p className="text-xs text-primary">Category: {category}</p>}
        <p className="text-sm">{description}</p>
        <Button className="mt-2" onClick={() => (window.location.href = `/event/${id}`)}>
          View Event
        </Button>
      </CardContent>
    </Card>
  );
}
