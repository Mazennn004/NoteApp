import z from "zod";

export const registerSchema=z.object({
    name: z.string().nonempty('Name is required'),
      email: z.email('Email is required'),
      password: z.string().nonempty('password is required'),
      age: z.string().regex(/\d/,'must be a number'),
      phone: z.string().regex(/^01[0-2,5]\d{8}/,'must be egyptain number'),
})