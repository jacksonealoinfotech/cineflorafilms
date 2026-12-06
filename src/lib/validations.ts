import { z } from 'zod';

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s().-]{7,20}$/, 'Please enter a valid phone / WhatsApp number.'),
  email: z
    .union([z.literal(''), z.string().trim().email('Please enter a valid email.')])
    .optional(),
  category: z.string().trim().min(1, 'Please choose a shoot type.'),
  date: z.string().trim().max(20).optional(),
  city: z.string().trim().max(120).optional(),
  message: z
    .string()
    .trim()
    .max(2000, 'Please keep it under 2000 characters.')
    .optional(),
  /** Honeypot: real visitors never see or fill this. */
  website: z.string().max(0).optional(),
});

export type BookingValues = z.infer<typeof bookingSchema>;

export type BookingStatus =
  'delivered' | 'provider_not_configured' | 'validation_error' | 'rate_limited' | 'error';

export interface BookingResult {
  ok: boolean;
  status: BookingStatus;
  message: string;
}
