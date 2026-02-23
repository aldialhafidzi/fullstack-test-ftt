export type CampaignType = {
    id: string
    name: string
    createdAt: string
}

export type PayloadCampaignType = Omit<CampaignType, "id" | "createdAt">