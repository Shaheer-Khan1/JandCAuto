import { z } from "zod";

// Firebase-compatible schemas for Firestore
export const userSchema = z.object({
  id: z.string(),
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid email address"),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const postSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  imageUrl: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const contactInquirySchema = z.object({
  id: z.string(),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  serviceNeeded: z.string().min(1, "Service needed is required"),
  message: z.string().min(1, "Message is required"),
  createdAt: z.date(),
  status: z.enum(["new", "in_progress", "completed"]).default("new"),
});

// Form schemas for validation
export const insertUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPostSchema = postSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertContactInquirySchema = contactInquirySchema.omit({
  id: true,
  createdAt: true,
  status: true,
});

// Type exports
export type User = z.infer<typeof userSchema>;
export type Post = z.infer<typeof postSchema>;
export type ContactInquiry = z.infer<typeof contactInquirySchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertPost = z.infer<typeof insertPostSchema>;
export type InsertContactInquiry = z.infer<typeof insertContactInquirySchema>;
