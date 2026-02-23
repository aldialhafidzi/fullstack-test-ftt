'use client'

import { useForm } from "react-hook-form";
import { LeadFormType, LeadFormSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateLead, useGetLeadDetail, useUpdateLead } from "@/hooks/useLeadServices";
import { useGetAllCampaign } from "@/hooks/useCampaignServices";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import useToaster from "@/hooks/useToaster";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const LeadForm = ({ className }: { className?: string }) => {
    const sp = useSearchParams();

    const editId = sp?.get('edit') || '';

    const { data: detail } = useGetLeadDetail(editId);

    const { data } = useGetAllCampaign();

    const createLead = useCreateLead();
    const updateLead = useUpdateLead();
    const toaster = useToaster();

    const isPending = createLead.isPending || updateLead.isPending;

    const campaigns = data?.data?.map(v => ({
        value: v?.id,
        label: v?.name,
    })) || [];

    const form = useForm<LeadFormType>({
        resolver: zodResolver(LeadFormSchema),
        defaultValues: {
            name: '',
            email: '',
            comment: '',
            campaignId: '',
        },
    });

    async function onSubmit(values: LeadFormType) {
        try {
            if (editId) {
                const { message } = await updateLead.mutateAsync({ id: editId, params: values });
                toaster.success(message);
            } else {
                const { message } = await createLead.mutateAsync(values);
                toaster.success(message);
            }
            form.reset();
        } catch (error: any) {
            console.log(error);
            toaster.error(error?.message || 'Something Wrong!');
        }
    }

    useEffect(() => {
        if (detail?.data) {
            form.setValue('name', detail.data?.name);
            form.setValue('email', detail.data?.email);
            form.setValue('comment', detail.data?.comment);
            form.setValue('campaignId', detail.data?.campaignId);
        }
    }, [detail]);

    return (
        <Card className={className}>
            <CardHeader>
                <CardTitle>Lead Form</CardTitle>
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
                                        <Input {...field} placeholder="Example: John Doe" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email </FormLabel>
                                    <FormControl >
                                        <Input {...field} placeholder="Example: jhon@grr.la" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="campaignId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Campaign</FormLabel>

                                    <Select
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Select a campaign" />
                                            </SelectTrigger>
                                        </FormControl>

                                        <SelectContent>
                                            {campaigns.map((c) => (
                                                <SelectItem
                                                    key={c.value}
                                                    value={c.value}
                                                >
                                                    {c.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="comment"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Comment </FormLabel>
                                    <FormControl >
                                        <Input {...field} placeholder="Example: I love this product" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button
                            type="submit"
                            disabled={isPending}
                        >
                            {
                                isPending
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

export default LeadForm;