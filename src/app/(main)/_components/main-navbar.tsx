"use client";

import BrandTitle from "@/components/brand-title";
import Link from "next/link";
import SignOutButton from "@/app/(main)/dashboard/_components/sign-out-button";

const MainNavbar = () => {

    const routes = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Leaderboard", path: "/leaderboard" }
    ];

    return (
        <header className={"flex items-center justify-between h-14 bg-neutral-50 border-b border-neutral-100 p-4"}>
            <BrandTitle show_logo={true} />

            <nav className={"flex items-center gap-4"}>
                {routes.map((route) => {
                    return (
                        <Link
                            key={route.path}
                            href={route.path}
                        >
                            {route.label}
                        </Link>
                    )
                })}
            </nav>

            <SignOutButton />
        </header>
    )

}

export default MainNavbar;