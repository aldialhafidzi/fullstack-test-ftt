import { BaseQueryParams } from "@/constants/base"
import { PayloadCampaignType } from "@/services/campaigns/_types"
import { createCampaign } from "@/services/campaigns/create"
import { deleteCampaign } from "@/services/campaigns/delete"
import { getAllCampaigns, getDetailCampaign } from "@/services/campaigns/get"
import { updateCampaign } from "@/services/campaigns/update"
import { TAG_CAMPAIGN } from "@/services/tags"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

const useGetAllCampaign = (params?: Partial<BaseQueryParams>) => {
    return useQuery({
        queryKey: [TAG_CAMPAIGN, JSON.stringify(params)],
        queryFn: () => getAllCampaigns(params),
    })
}

const useGetCampaignDetail = (id: string) => {
    return useQuery({
        queryKey: [TAG_CAMPAIGN, id],
        queryFn: () => getDetailCampaign(id),
        enabled: !!id
    })
}

const useCreateCampaign = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (payload: PayloadCampaignType) => createCampaign(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [TAG_CAMPAIGN] })
        }
    })
}

const useUpdateCampaign = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (payload: { id: string, params: PayloadCampaignType }) => updateCampaign(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [TAG_CAMPAIGN] })
        }
    })
}

const useDeleteCampaign = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteCampaign(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [TAG_CAMPAIGN] })
        }
    })
}

export {
    useGetAllCampaign,
    useGetCampaignDetail,
    useCreateCampaign,
    useUpdateCampaign,
    useDeleteCampaign
}