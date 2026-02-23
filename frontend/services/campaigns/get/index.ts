import { BaseQueryParams, BaseResponse } from "@/constants/base"
import fetcher from "@/lib/fetcher"
import { TAG_CAMPAIGN } from "@/services/tags"
import qs from "qs"
import { CampaignType } from "../_types"

export async function getAllCampaigns(params?: Partial<BaseQueryParams>): Promise<BaseResponse<CampaignType[]>> {
    const res = await fetcher(`/campaigns?${qs.stringify(params)}`, {
        next: {
            tags: [TAG_CAMPAIGN, JSON.stringify(params)]
        }
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}

export async function getDetailCampaign(id: string): Promise<BaseResponse<CampaignType>> {
    const res = await fetcher(`/campaigns/${id}`, {
        next: {
            tags: [TAG_CAMPAIGN, id]
        }
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}