import {z} from 'zod';

export const signupSchema = z.object({
    username:z
    .string()
    .trim()
    .min(3,"Username at least must be 3 characters")
    .max(30,"Username must be 30 characters or less"),

    email:z
    .string()
    .trim()
    .min(1,"Email is required")
    .pipe(z.email("Invalid email address")),

    password:z
    .string()
    .min(6,"Password must be at least 6 characters"),
    
     country: z
        .string()
        .min(1,'Choose a country'),
});