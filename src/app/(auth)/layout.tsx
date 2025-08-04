import React from "react";
import MaxWidthWrapper from "@/components/max-width-wrapper";
import Navbar from "@/app/(landing)/_components/navbar";

type AuthLayoutProps = {
    children: React.ReactNode
}

export default async function AuthLayout({ children }: AuthLayoutProps){

    return (
        <MaxWidthWrapper>
            <Navbar />
            {children}
        </MaxWidthWrapper>
    )

}