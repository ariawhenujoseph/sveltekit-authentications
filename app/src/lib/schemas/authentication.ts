

import { z } from "zod/v4";


export const registrationSchema = z.object({
    username: z
        .string()
        .max(20, "Your username is long")
        .min(7, "Your username is short"),
    email: z
        .string()
        .max(30, "Your email is long")
        .min(7, "Your email is short"),
    password: z
        .string()
        .max(20, "Your password is long")
        .min(7, "Your password is short")
});



export const loginSchema = z.object({
    email: z
        .string()
        .max(30, "Your email is long")
        .min(7, "Your email is short"),
    password: z
        .string()
        .max(20, "Your password is long")
        .min(7, "Your password is short")
});


export const passwordResetSchema = z.object({
    email: z
        .string()
        .max(30, "Your email is long")
        .min(7, "Your email is short")
});


export const passwordUpdateSchema = z.object({
    password: z
        .string()
        .max(20, "Your password is long")
        .min(7, "Your password is short")
});