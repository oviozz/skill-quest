import React from "react";
import MainNavbar from "@/app/(main)/_components/main-navbar";

type MainLayoutProps = {
    children: React.ReactNode;
}

export default async function MainLayout({ children }: MainLayoutProps){

    return (
        <div>
            <MainNavbar />
            <div>{children}</div>
        </div>
    )
}