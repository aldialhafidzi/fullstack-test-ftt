'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import useDebounce from "@/hooks/useDebounce";
import { useDeleteLead, useGetAllLead } from "@/hooks/useLeadServices";
import useToaster from "@/hooks/useToaster";
import { cn } from "@/lib/utils";
import { SentimentValue } from "@/services/sentiments/_types";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const LeadTable = ({ className }: { className?: string }) => {
    const sp = useSearchParams();
    const router = useRouter();
    const toaster = useToaster();
    const deleteLead = useDeleteLead()

    const [search, setSearch] = useState<string>('')
    const debounceSearch = useDebounce<string>(search, 500)

    const params = useMemo(() => {
        return {
            page: Number(sp?.get('page') || 1),
            limit: Number(sp?.get('limit') || 5),
            search: String(sp?.get('search') || '')
        }
    }, [sp, debounceSearch]);


    const { data, isLoading } = useGetAllLead(params);
    const leads = data?.data || [];
    const total = data?.meta?.total || 0;
    const totalPage = data?.meta?.totalPage || 0;

    const handleNextPage = (newPage: number) => {
        router.push(`/?page=${newPage}`)
    }

    const handleDelete = async (id: string) => {
        try {
            const { message } = await deleteLead.mutateAsync(id);
            toaster.success(message);
        } catch (error: any) {
            toaster.warning(error?.message || 'Something Wrong!');
        }
    }

    const handleEdit = (id: string) => {
        router.push(`/?edit=${id}`);
    }

    const getColorSentiment = (sentiment: SentimentValue) => {
        const colors = {
            neutral: 'text-gray-500',
            positive: 'text-green-500',
            negative: 'text-red-500'
        }

        return colors?.[sentiment] || '';
    }

    useEffect(() => {
        router.push(`/?page=1&search=${debounceSearch}`);
    }, [debounceSearch]);

    return (
        <div className={cn('flex flex-col gap-6', className)}>
            <Card>
                <CardHeader className="flex justify-between items-center gap-4">
                    <CardTitle className="flex-auto">Leads Table</CardTitle>
                    <Input value={search} className="flex-none w-1/3" placeholder="Search Leads.." onChange={(e) => setSearch(e.target.value)} />
                </CardHeader>

                <CardContent className="overflow-auto">
                    <table className="w-full border">
                        <thead>
                            <tr className="bg-slate-100">
                                <th className="border p-2">CreatedAt</th>
                                <th className="border p-2">Name</th>
                                <th className="border p-2">Email</th>
                                <th className="border p-2">Campaign</th>
                                <th className="border p-2">Comment</th>
                                <th className="border p-2">Sentiment</th>
                                <th className="border p-2">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {isLoading &&
                                <tr>
                                    <td colSpan={5} className="p-2 text-center">Loading...</td>
                                </tr>
                            }

                            {leads.map((l) => (
                                <tr key={l.id}>
                                    <td className="border p-2">
                                        {new Date(l.createdAt).toLocaleString()}
                                    </td>
                                    <td className="border p-2">
                                        {l.name}
                                    </td>
                                    <td className="border p-2">
                                        {l.email}
                                    </td>
                                    <td className="border p-2">
                                        {l?.campaign?.name}
                                    </td>
                                    <td className="border p-2">
                                        {l?.comment || '-'}
                                    </td>
                                    <td className={cn('border p-2 uppercase', getColorSentiment(l?.sentiment?.sentiment))}>
                                        {l?.sentiment?.sentiment || '-'}
                                    </td>
                                    <td className="border p-2">
                                        <div className="flex gap-1 justify-center">
                                            <Button type="button" variant="destructive" onClick={() => handleDelete(l.id)}>
                                                Delete
                                            </Button>

                                            <Button type="button" variant="outline" onClick={() => handleEdit(l.id)}>
                                                Edit
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>

            <div className="flex justify-between items-center">
                <div className="flex-none">
                    <p>Show {leads?.length} data from {total}</p>
                </div>
                <div className="flex flex-auto gap-2 justify-end">
                    {Array.from({ length: totalPage }).map(
                        (_, i) => (
                            <Button
                                key={i}
                                variant={
                                    params.page === i + 1
                                        ? 'default'
                                        : 'outline'
                                }
                                onClick={() => handleNextPage(i + 1)}
                            >
                                {i + 1}
                            </Button>
                        ),
                    )}
                </div>
            </div>
        </div>
    )
}

export default LeadTable;