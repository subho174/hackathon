"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import { IEvent } from "@/src/types/event";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import LogoutButton from "@/src/components/LogOutButton";

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    category: "Others",
    // date: "",
    location: "",
  });

  const { data, isPending } = useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      return await axios.get("/api/events");
    },
  });

  const events: IEvent[] = data?.data.data;

  //   const socket = useSocket();
  //   useEffect(() => {
  //     if (!socket) return;

  //     const handleUpdate = () => refetch();
  //     socket.on("event:update", handleUpdate);

  //     return () => {
  //       socket.off("event:update", handleUpdate);
  //     };
  //   }, [socket]);
// console.log(new Date(filters.date).toLocaleDateString(), new Date(events[0].date).toLocaleDateString());

  const filtered = events?.filter(
    (e) =>
      e.title.toLowerCase().includes(search.toLowerCase()) &&
      (!filters.category || e.category === filters.category) &&
      (!filters.location || e.location.includes(filters.location)) 
      // && (!filters.date || new Date(e.date).toLocaleDateString() === new Date(filters.date).toLocaleDateString())
  );

  if (isPending) return <>Loading</>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <LogoutButton />
        <Input
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex gap-2">
          {/* <Input
            placeholder="Category"
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
          /> */}
          <Select
            value={filters.category}
            onValueChange={(value) =>
              setFilters({ ...filters, category: value })
            }
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Category</SelectLabel>
                <SelectItem value="Tech">Tech</SelectItem>
                <SelectItem value="Art">Art</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
                <SelectItem value="Music">Music</SelectItem>
                <SelectItem value="Education">Education</SelectItem>
                <SelectItem value="Social">Social</SelectItem>
                <SelectItem value="Gaming">Gaming</SelectItem>
                <SelectItem value="Culture">Culture</SelectItem>
                <SelectItem value="Others">Others</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          {/* <Input
            type="date"
            value={filters.date}
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          /> */}
          <Input
            placeholder="Location"
            value={filters.location}
            onChange={(e) =>
              setFilters({ ...filters, location: e.target.value })
            }
          />
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((event: IEvent, i: number) => (
          <div key={i} className="border rounded p-4 bg-card shadow">
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p className="text-sm text-muted-foreground">
              {new Date(event.date).toLocaleDateString()} — {event.location}
            </p>
            <p className="mt-2 text-sm">{event.description}</p>
            <Button
              className="mt-3"
              onClick={() =>
                (window.location.href = `/event/${event._id?.toString()}`)
              }
            >
              View Event
            </Button>
          </div>
        ))}
      </div>
      <Button asChild>
        <Link href="/event/create">Create Event</Link>
      </Button>
    </div>
  );
}
