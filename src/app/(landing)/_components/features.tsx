
export default function Features(){

    const features = [
        {
            label: "Auto Task List",
            description: "We make a simple to-do list for each skill you pick."
        },
        {
            label: "Helpful Links",
            description: "Each task comes with videos or articles to help you learn."
        },
        {
            label: "Points & Levels",
            description: "Finish tasks to get points, level up, and see your progress."
        },
        {
            label: "Track Time",
            description: "See how much time you spend on each task and skill."
        }
    ];

    return (
        <div className={"grid grid-cols-2 gap-4 mx-auto max-w-screen-md"}>
            {features.map((feature, index) => {
                return (
                    <FeatureCard
                        key={index}
                        label={feature.label}
                        description={feature.description}
                    />
                )
            })}
        </div>
    )

}


function FeatureCard({ label, description }: {
    label: string,
    description: string
}){

    return (
        <div className={"bg-neutral-100 rounded-lg p-4 max-w-md"}>
            <p className={"font-semibold"}>{label}</p>
            <span className={"text-muted-foreground"}>{description}</span>
        </div>
    )

}
