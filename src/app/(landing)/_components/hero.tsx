import Button from "@/components/ui-design/button";
import Link from "next/link";

export default function Hero(){

    return (
        <div className={"bg-white flex flex-col items-center gap-2 py-20"}>
            <h1 className={"text-3xl sm:text-5xl font-bold max-w-lg text-balance text-center"}>
                Learn Your Way, One todo At A Time.
            </h1>

            <p className={"text-xl text-neutral-800"}>Get Resources, Help and many more</p>

            <Link href={"/dashboard"}>
                <Button className={"mt-1 text-xl hover:scale-105 transition-all delay-100"}>
                    Start Studying Today
                </Button>
            </Link>

        </div>
    )


}