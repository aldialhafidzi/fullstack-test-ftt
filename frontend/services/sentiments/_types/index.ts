export type SentimentValue = 'negative' | 'neutral' | 'positive'

export type SentimentType = {
    id: string
    leadId: string
    sentiment: SentimentValue
    createdAt: string   
}