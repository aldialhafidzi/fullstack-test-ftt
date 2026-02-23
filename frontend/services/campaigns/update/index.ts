import { BaseResponse } from "@/constants/base"
import fetcher from "@/lib/fetcher"
import { CampaignType, PayloadCampaignType } from "../_types"

export async function updateCampaign({
    id,
    params
}: {
    id: string,
    params: PayloadCampaignType
}): Promise<BaseResponse<CampaignType>> {
    const res = await fetcher(`/campaigns/${id}`, {
        method: 'PUT',
        body: JSON.stringify(params)
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}