import { BaseResponse } from "@/constants/base"
import fetcher from "@/lib/fetcher"
import { LeadType } from "../_types"

export async function deleteLead(id: string): Promise<BaseResponse<LeadType>> {
    const res = await fetcher(`/leads/${id}`, {
        method: 'DELETE'
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}