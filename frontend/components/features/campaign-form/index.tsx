'use client'

import { useForm } from "react-hook-form";
import { CampaignFormType, CampaignFormSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateCampaign, useGetCampaignDetail, useUpdateCampaign } from "@/hooks/useCampaignServices";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import useToaster from "@/hooks/useToaster";

const CampaignForm = ({ className }: { className?: string }) => {
    const sp = useSearchParams();
    const toaster = useToaster();

    const createCampaign = useCreateCampaign();
    const updateCampaign = useUpdateCampaign();

    const editId = sp.get('edit') || '';

    const { data: detail } = useGetCampaignDetail(editId);

    const form = useForm<CampaignFormType>({
        resolver: zodResolver(CampaignFormSchema),
        defaultValues: {
            name: ''
        },
    });

    async function onSubmit(values: CampaignFormType) {
        try {
            if (editId) {
                const { message } = await updateCampaign.mutateAsync({ id: editId, params: values });
                toaster.success(message);
            } else {
                const { message } = await createCampaign.mutateAsync(values);
                toaster.success(message);
            }
            form.reset();
        } catch (error: any) {
            toaster.error(error?.message || 'Something Wrogn!');
        }
    }

    useEffect(() => {
        if (detail?.data) {
            form.setValue('name', detail?.data?.name);
        }
    }, [detail]);

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>Campaign Form</CardTitle>
            </CardHeader>

            <CardContent>
                <Form {...form} >
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name </FormLabel>
                                    <FormControl >
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button
                            type="submit"
                            disabled={createCampaign.isPending}
                        >
                            {
                                createCampaign.isPending
                                    ? 'Saving...'
                                    : 'Save'
                            }
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}

export default CampaignForm;