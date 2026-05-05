import { z } from "zod";

export const createOrderSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().trim().regex(/^[0-9+\-\s]{8,20}$/).optional(),
  name: z.string().trim().max(120).optional(),
  coupon_code: z.string().trim().max(40).optional(),
}).refine((value) => value.email || value.phone, "Email or phone is required for guest checkout.");

export const verifyPaymentSchema = z.object({
  order_id: z.string().uuid(),
  razorpay_order_id: z.string().min(5),
  razorpay_payment_id: z.string().min(5),
  razorpay_signature: z.string().min(20),
});

export const grantAccessSchema = z.object({
  user_id: z.string().uuid().optional(),
  note: z.string().trim().max(500).optional(),
});
