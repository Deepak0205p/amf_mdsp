import { z } from 'zod';
import { validatePostalCode, validateMobileNumber } from './locationValidation';

export const onboardingFormSchema = z
  .object({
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

    // Address fields - ALL required
    country: z.string().min(1, 'Please select your country'),
    state: z.string().min(1, 'Please select your state / region'),
    district: z.string().min(2, 'District / City is required'),
    fullAddress: z.string().min(5, 'Please enter your full address (at least 5 characters)'),
    postalCode: z.string().min(1, 'Postal / ZIP code is required'),

    // Mobile number
    phone: z.string().min(1, 'Mobile number is required'),
    referralSource: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // 1. Validate postal / PIN / ZIP code strictly for selected country, state, and district
    if (data.country && data.postalCode) {
      const postalRes = validatePostalCode(
        data.country,
        data.state || '',
        data.district || '',
        data.postalCode
      );
      if (!postalRes.isValid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['postalCode'],
          message: postalRes.message,
        });
      }
    }

    // 2. Validate mobile number strictly for selected country (reject landline, telephone & fake numbers)
    if (data.country && data.phone) {
      const mobileRes = validateMobileNumber(data.country, data.phone);
      if (!mobileRes.isValid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['phone'],
          message: mobileRes.message,
        });
      }
    }
  });

export type OnboardingFormData = z.infer<typeof onboardingFormSchema>;
