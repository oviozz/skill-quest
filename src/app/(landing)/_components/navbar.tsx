"use client";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {cn} from "@/lib/utils";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import BrandTitle from "@/components/brand-title";

export default function Navbar(){

    const pathname = usePathname();

    const routes = [
        { label: "Sign in", path: "/sign-in" },
        { label: "Sign up", path: "/sign-up" }
    ]

    return (
        <MaxWidthWrapper className={"max-w-screen-xl p-4"}>
            <div className={"flex justify-between items-center h-14 px-5 bg-neutral-50 border border-neutral-100 rounded-3xl"}>

                <Link href={"/"}>
                    <BrandTitle show_logo={true} />
                </Link>

                <nav className={"flex items-center gap-5 text-base"}>
                    { routes.map(route => {
                        return (
                            <Link
                                className={cn(
                                    "hover:text-gray-800",
                                    route.path === pathname ? "text-gray-950" : "text-neutral-500"
                                )}
                                key={route.path}
                                href={route.path}
                            >
                                {route.label}
                            </Link>
                        )
                    })}
                </nav>

            </div>
        </MaxWidthWrapper>
    )
}