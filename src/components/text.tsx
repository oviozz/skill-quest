import React from "react";
import {cn} from "@/lib/utils";

type TextVariants = "default" | "error" | "success"

type TextProps = {
    content: string | undefined,
    variant_type?: TextVariants
    className?: string,
};

export default function Text({content, className, variant_type}: TextProps) {

    const variants: Record<TextVariants, string> = {
        default: "text-black",
        error: "text-red-500",
        success: "text-green-500"
    }

    if (!content){
        return null;
    }

    return (
        <p
            className={cn(
                "text-sm font-medium",
                variants[variant_type ?? "default"],
                className
            )}
        >
            {content}
        </p>
    )

}