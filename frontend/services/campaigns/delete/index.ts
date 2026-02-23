import { BaseResponse } from "@/constants/base"
import fetcher from "@/lib/fetcher"
import { CampaignType } from "../_types"

export async function deleteCampaign(id: string): Promise<BaseResponse<CampaignType>> {
    const res = await fetcher(`/campaigns/${id}`, {
        method: 'DELETE'
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}