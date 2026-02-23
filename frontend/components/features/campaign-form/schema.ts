import * as z from 'zod';

export const CampaignFormSchema = z.object({
    name: z.string().min(2, 'Minimum 2 characters')
});

export type CampaignFormType = z.infer<
    typeof CampaignFormSchema
>;