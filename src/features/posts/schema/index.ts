import z from "zod";

export const postFormSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  body: z.string().min(10, "Description must be at least 10 characters."),
});
