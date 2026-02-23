import { BaseResponse } from "@/constants/base"
import fetcher from "@/lib/fetcher"
import { LeadType, PayloadLeadType } from "../_types"

export async function createLead(params: PayloadLeadType): Promise<BaseResponse<LeadType>> {
    const res = await fetcher(`/leads`, {
        method: 'POST',
        body: JSON.stringify(params)
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}