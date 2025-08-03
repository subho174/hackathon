import z from "zod";

export const profileSetUpSchema = z.object({
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  skills: z.string().min(1, "Please enter at least one skill"),
  role: z.enum(["user", "organizer"]),
});

export type profileSetUpSchemaType = z.infer<typeof profileSetUpSchema>;
