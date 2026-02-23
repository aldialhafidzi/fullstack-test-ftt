import * as z from 'zod';

export const LeadFormSchema = z.object({
    name: z.string().min(2, 'Minimum 2 characters'),
    email: z.email('Invalid email'),
    comment: z.string().min(2, 'Minimum 10 characters'),
    campaignId: z.string().min(1, 'Please select a campaign'),
});

export type LeadFormType = z.infer<
    typeof LeadFormSchema
>;