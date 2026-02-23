import { CampaignType } from "@/services/campaigns/_types"
import { SentimentType } from "@/services/sentiments/_types"

export type LeadType = {
    id: string
    name: string
    email: string
    campaignId: string
    comment: string
    createdAt: string
    campaign: CampaignType
    sentiment: SentimentType
}

export type PayloadLeadType = Omit<LeadType, "id" | "createdAt" | "campaign" | "sentiment">