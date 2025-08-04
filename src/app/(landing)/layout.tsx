import Navbar from "@/app/(landing)/_components/navbar";

type LandingLayoutProps = {
    children: React.ReactNode
}

export default async function LandingLayout({ children }: LandingLayoutProps){

    return (
        <div>
            <Navbar />
            <div className={"flex-grow"}>
                {children}
            </div>
        </div>
    )

}