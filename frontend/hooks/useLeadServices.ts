import { BaseQueryParams } from "@/constants/base"
import { PayloadLeadType } from "@/services/leads/_types"
import { createLead } from "@/services/leads/create"
import { deleteLead } from "@/services/leads/delete"
import { getAllLeads, getDetailLead } from "@/services/leads/get"
import { updateLead } from "@/services/leads/update"
import { TAG_LEAD } from "@/services/tags"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

const useGetAllLead = (params?: Partial<BaseQueryParams>) => {
    return useQuery({
        queryKey: [TAG_LEAD, JSON.stringify(params)],
        queryFn: () => getAllLeads(params),
    })
}

const useGetLeadDetail = (id: string) => {
    return useQuery({
        queryKey: [TAG_LEAD, id],
        queryFn: () => getDetailLead(id),
        enabled: !!id
    })
}

const useCreateLead = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (payload: PayloadLeadType) => createLead(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [TAG_LEAD] })
        }
    })
}

const useUpdateLead = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (payload: { id: string, params: PayloadLeadType }) => updateLead(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [TAG_LEAD] })
        }
    })
}

const useDeleteLead = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteLead(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [TAG_LEAD] })
        }
    })
}

export {
    useGetAllLead,
    useGetLeadDetail,
    useCreateLead,
    useUpdateLead,
    useDeleteLead
}