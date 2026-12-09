import { 
    Breadcrumb,
    BreadcrumbItem, 
    BreadcrumbLink, 
    BreadcrumbList, 
    BreadcrumbPage, 
    BreadcrumbSeparator 
} from "@/components/ui/breadcrumb"

import { 
    Card,
    CardHeader, 
    CardTitle,
    CardContent 
} from "@/components/ui/card"
import Link from "next/link"
import TransactionForm from "@/components/transaction-form"

export default function NewTransactionPage(){
    return(
        <div className="max-w-screen-1xl mx-auto py-10 px-6">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink render={<Link href="/dashboard" />}>
                            Dashboard
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink render={<Link href="/dashboard/transactions/new" />}>
                            Transaction
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                        <BreadcrumbSeparator/>
                    <BreadcrumbItem>
                        <BreadcrumbPage>
                          New Transaction
                        </BreadcrumbPage>
                    </BreadcrumbItem>    
                </BreadcrumbList>
            </Breadcrumb>
            <Card className="mt-4 max-w-md">
                <CardHeader>
                    <CardTitle>
                        New Transaction
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <TransactionForm/>
                </CardContent>

            </Card>
        </div>
        )
}