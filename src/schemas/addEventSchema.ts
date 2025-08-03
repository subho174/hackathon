import z from "zod";

export const addEventSchema = z.object({
  title: z.string().min(3, "Event title must be at least 3 characters long"),
  description: z
    .string()
    .min(10, "Event title must be at least 10 characters long")
    .max(100, "Event title can not be more than 100 characters long"),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date format",
  }),
  location: z.string().min(3, "Location must be at least 3 characters long"),
  category: z.enum([
    "Tech",
    "Art",
    "Sports",
    "Music",
    "Education",
    "Social",
    "Gaming",
    "Culture",
    "Others",
  ]),
});

export type addEventSchmaType = z.infer<typeof addEventSchema>;
