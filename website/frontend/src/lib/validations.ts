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

  // Address fields
  country: z.string().min(1, 'Please select your country'),
  state: z.string().min(1, 'Please select your state / region'),
  district: z.string().optional(),
  fullAddress: z.string().min(5, 'Please enter your full address'),
  postalCode: z
    .string()
    .min(1, 'Postal / ZIP code is required')
    .refine(
      (val) => /^[A-Za-z0-9\s\-]{3,10}$/.test(val.trim()),
      { message: 'Please enter a valid postal / ZIP code' }
    ),

  // Phone with ISD prefix auto-set
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .refine(
      (val) => {
        const raw = val.trim();
        // Extract pure digits (may include ISD)
        const digits = raw.replace(/\D/g, '');
        // Must contain between 7 and 15 digits total
        if (digits.length < 7 || digits.length > 15) {
          return false;
        }
        // Reject all repeated identical digits
        if (/^(\d)\1+$/.test(digits)) {
          return false;
        }
        // Reject trivial sequences
        if (digits === '1234567890' || digits === '0123456789' || digits === '9876543210') {
          return false;
        }
        return true;
      },
      {
        message: 'Please enter a valid mobile number',
      }
    ),
  referralSource: z.string().optional(),
});

export type OnboardingFormData = z.infer<typeof onboardingFormSchema>;
