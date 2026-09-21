import { z } from 'zod';

export const onboardingFormSchema = z.object({
  // Step 1: Select Service
  services: z.array(z.string()).min(1, 'Please select at least one service'),
  customScope: z.string().optional(),

  // Step 2: Project Details
  projectTitle: z.string().min(3, 'Project title must be at least 3 characters'),
  projectScope: z.string().min(10, 'Please describe your project scope and objectives (min 10 characters)'),
  targetAudience: z.string().optional(),

  // Step 3: Budget & Timeline
  budgetRange: z.string().min(1, 'Please select a budget range'),
  desiredTimeline: z.string().min(1, 'Please select a desired timeline'),

  // Step 4: Your Info
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Please enter a valid email address'),
  companyName: z.string().min(1, 'Company or organization name is required'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .refine(
      (val) => /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/.test(val.trim()),
      {
        message: 'Please enter a valid phone number (e.g. +91 98765 43210)',
      }
    ),
  referralSource: z.string().optional(),
});

export type OnboardingFormData = z.infer<typeof onboardingFormSchema>;
