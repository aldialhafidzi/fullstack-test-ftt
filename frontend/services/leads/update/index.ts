import { BaseResponse } from "@/constants/base"
import fetcher from "@/lib/fetcher"
import { LeadType, PayloadLeadType } from "../_types"

export async function updateLead({
    id,
    params
}: {
    id: string,
    params: PayloadLeadType
}): Promise<BaseResponse<LeadType>> {
    const res = await fetcher(`/leads/${id}`, {
        method: 'PUT',
        body: JSON.stringify(params)
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}