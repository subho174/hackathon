"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addEventSchema,
  addEventSchmaType,
} from "@/src/schemas/addEventSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import axios from "axios";
import { Loader2 } from "lucide-react";
import LogoutButton from "@/src/components/LogOutButton";

export default function CreateEventPage() {
  const router = useRouter();

  const form = useForm<addEventSchmaType>({
    resolver: zodResolver(addEventSchema),
    defaultValues: {
      title: "",
      description: "",
      date: "",
      location: "",
      category: "Others",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: addEventSchmaType) => {
      try {
        const res = await axios.post("/api/events", data);
        console.log(res);

        form.reset();
        router.push(`/event/${res.data.data.id}`);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          console.error("Server Error:", err.response?.data);
        } else {
          console.error("Unknown Error:", err);
        }
      }
    },
  });

  return (
    <div className="max-w-2xl mx-auto p-4">
        <LogoutButton />
      <Card>
        <CardHeader className="text-xl font-semibold">
          Create New Event
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit((data: addEventSchmaType) =>
                mutate(data)
              )}
            >
              <div className="grid gap-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter event title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter event description in 100 characters"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          placeholder="Enter event date"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter location" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>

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
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button disabled={isPending} type="submit">
                  {isPending ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Creating..
                    </>
                  ) : (
                    "Create Event"
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
