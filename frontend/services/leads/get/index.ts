import { BaseQueryParams, BaseResponse } from "@/constants/base"
import fetcher from "@/lib/fetcher"
import { TAG_LEAD } from "@/services/tags"
import qs from "qs"
import { LeadType } from "../_types"

export async function getAllLeads(params?: Partial<BaseQueryParams>): Promise<BaseResponse<LeadType[]>> {
    const res = await fetcher(`/leads?${qs.stringify(params)}`, {
        next: {
            tags: [TAG_LEAD, JSON.stringify(params)]
        }
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}

export async function getDetailLead(id: string): Promise<BaseResponse<LeadType>> {
    const res = await fetcher(`/leads/${id}`, {
        next: {
            tags: [TAG_LEAD, id]
        }
    })

    if (!res.ok) throw await res.json()
    return await res.json()
}