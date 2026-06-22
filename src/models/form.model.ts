import {z} from "zod";

export const schema = z.object({
    title: z.string().min(3, "El titulo es obligatorio"),
    completed: z.boolean()
})

export type FormValues = z.infer<typeof schema>;