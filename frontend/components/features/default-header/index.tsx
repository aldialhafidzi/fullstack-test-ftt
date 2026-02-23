import { Button } from "@/components/ui/button";
import Link from "next/link";

const DefaultHeader = () => {
    return (
        <header className="flex gap-6 items-center justify-between max-w-6xl mx-auto py-6">
            <div className="flex justify-start gap-4 flex-none">
                <Link href="/">
                    <Button variant="outline">Leads View</Button>
                </Link>

                <Link href="/campaigns">
                    <Button variant="outline">Campaign View</Button>
                </Link>
            </div>

            <div className="flex-auto flex justify-end">
                <div className="flex flex-col gap-1 text-right">
                    <h1 className="font-semibold">Aldi Alhafidzi</h1>
                    <p className="text-sm">aldi.alhafidzi@gmail.com</p>
                </div>
            </div>
        </header>
    )
}

export default DefaultHeader;