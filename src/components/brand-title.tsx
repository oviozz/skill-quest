import {cn} from "@/lib/utils";
import { Layers } from "lucide-react";

type BrandTitleProps = {
    className?: string,
    show_logo?: boolean
}

export default function BrandTitle({ className, show_logo = false }: BrandTitleProps){

    return (
        <h1 className={cn(
            "flex items-center font-bold text-2xl",
            className
        )}>
            { show_logo && <Layers className={"mr-1.5"} /> }
            Skill
            <span className={"ml-1 font-medium"}>Quest</span>
        </h1>
    )

}