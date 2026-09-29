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
      (val) => {
        const raw = val.trim();
        // Must match phone character structure
        if (!/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/.test(raw)) {
          return false;
        }
        // Extract pure digits
        const digits = raw.replace(/\D/g, '');
        // Must contain between 10 and 15 digits (standard E.164 phone length)
        if (digits.length < 10 || digits.length > 15) {
          return false;
        }
        // Reject all repeated identical digits like '0000000000' or '1111111111'
        if (/^(\d)\1+$/.test(digits)) {
          return false;
        }
        // Reject trivial ascending/descending sequences like '1234567890' or '9876543210' if matched directly
        if (digits === '1234567890' || digits === '0123456789' || digits === '9876543210') {
          return false;
        }
        return true;
      },
      {
        message: 'Please enter a valid 10-digit mobile number with country code (e.g. +91 98765 43210)',
      }
    ),
  referralSource: z.string().optional(),
});

export type OnboardingFormData = z.infer<typeof onboardingFormSchema>;
