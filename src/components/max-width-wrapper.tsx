import React from "react";
import {cn} from "@/lib/utils";

type MaxWidthWrapperProps = {
    children: React.ReactNode,
    className?: string
}
export default function MaxWidthWrapper({ children, className }: MaxWidthWrapperProps){

    return (
        <div className={cn("mx-auto max-w-screen-2xl w-full", className)}>
            {children}
        </div>
    )

}