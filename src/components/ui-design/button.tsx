import React from "react";
import {cn} from "@/lib/utils";
import {Loader} from "lucide-react";

type ButtonProps = {
    children: React.ReactNode,
    className?: string,
    loading?: boolean,
    loadingText?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ children, className, loading, loadingText, ...props }: ButtonProps){

    return (
        <button
            className={cn("bg-neutral-900 hover:bg-neutral-800 text-white px-4 py-1 rounded-xl hover:cursor-pointer select-none", className)}
            {...props}
        >
            {loading ? (
                <div className={"flex justify-center items-center gap-1"}>
                    <Loader className={"animate-spin size-4"} />
                    <span>{loadingText}</span>
                </div>
            ) : (
                children
            )}
        </button>
    )

}