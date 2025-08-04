"use client";

import React, {useTransition} from "react";
import Button from "@/components/ui-design/button";
import {cn} from "@/lib/utils";
import {useRouter} from "next/navigation";

export default function SignOutButton({ className }: { className?: string }){

    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const onLogoutHandler = () => {
        startTransition(() => {
            // TODO finish logout function
            router.replace("/");
        });
    }


    return (
        <Button
            className={cn("bg-red-500 hover:bg-red-600 text-white", className)}
        >
            Logout
        </Button>
    )

}