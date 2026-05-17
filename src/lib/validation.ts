import { z } from 'zod';

export const authSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const deviceSchema = z.object({
  name: z.string().min(2).max(120),
  serialNumber: z.string().min(4).max(120),
  model: z.string().min(2).max(120),
  firmware: z.string().min(1).max(40),
  location: z.string().max(120).optional(),
});

export const productSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().min(2).max(120),
  category: z.string().min(2).max(120),
  summary: z.string().min(10).max(200),
  description: z.string().min(20).max(1000),
});