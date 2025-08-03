"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { IEvent } from "@/src/types/event";
import { Loader2 } from "lucide-react";
import LogoutButton from "@/src/components/LogOutButton";

export default function EventDetailPage() {
  const { id } = useParams();
  const [comment, setComment] = useState("");

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["event", id],
    queryFn: async () => {
      return await axios.get(`/api/event?eventId=${id}`);
    },
  });

  const event: IEvent = data?.data?.data;

  const { data: commentsData } = useQuery({
    queryKey: ["comments", id],
    queryFn: async () => await axios.get(`/api/event/comments?eventId=${id}`),
  });
  interface Comment {
    user: {
      name: string;
    };
    text: string;
  }

  const comments: Comment[] = commentsData?.data.data;

  // const comments = data
  const rsvpMutation = useMutation({
    mutationFn: async () => {
      return await axios.post("/api/event/rsvp", { eventId: id });
      // socket?.emit("event:update");
    },
  });

  const commentMutation = useMutation({
    mutationFn: async () => {
      return await axios.post("/api/event/comments", {
        text: comment,
        eventId: id,
      });
      // socket?.emit("comment:new", id);
    },
  });

  // useEffect(() => {
  //   if (!socket) return;
  //   socket.on('comment:new', (eventId) => {
  //     if (eventId === id) refetchComments();
  //   });
  //   return () => socket.off('comment:new');
  // }, [socket]);

  if (isPending) return <>Loading</>;
  if (isError) return <>{error.message}</>;
  console.log(commentMutation.error, event);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <LogoutButton />
      <Card className="mb-6">
        <CardHeader className="text-2xl font-bold">{event?.title}</CardHeader>
        <CardContent className="space-y-4">
          <p>{event?.description}</p>
          <p>{event.category}</p>
          <p className="text-sm text-muted-foreground">
            {new Date(event?.date).toLocaleDateString()} — {event?.location}
          </p>
          <Button
            disabled={rsvpMutation.isPending}
            onClick={() => rsvpMutation.mutate()}
          >
            {rsvpMutation.isPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              "RSVP"
            )}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="text-xl font-semibold">Comments</CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {comments?.map((c, i) => (
              <div key={i} className="p-2 rounded bg-muted text-sm">
                <strong>{(c.user?.name as string) || "Anonymous"}:</strong>{" "}
                {c.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <Input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
            />
            <Button onClick={() => commentMutation.mutate()}>Send</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
