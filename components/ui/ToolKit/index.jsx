import SectionWrapper from "../../SectionWrapper"

const ToolKit = () => {

    const features = [
        {
            title: "Autonomous Negotiation",
            desc: "AI agents negotiate lease renewals against real-time market data, maximizing rental income without human intervention."
        },
        {
            title: "Vendor Truth Database",
            desc: "Proprietary database of real repair costs and vendor performance across markets, preventing overpaying and scams."
        },
        {
            title: "Computer Vision Validation",
            desc: "AI-powered image analysis validates maintenance requests before dispatching vendors, reducing false claims by 60%."
        },
        {
            title: "Zero-Touch Operations",
            desc: "Complete property management automation—from tenant communication to vendor dispatch—with zero human touchpoints."
        },
        {
            title: "Zombie Portfolio Focus",
            desc: "Specialized in managing the bottom 20% of units that traditional managers can't service profitably."
        },
        {
            title: "Scalable Infrastructure",
            desc: "Enable property managers to scale assets indefinitely without adding headcount, powered by autonomous agents."
        },
    ]

    return (
        <SectionWrapper>
            <div id="toolkit" className="max-w-screen-xl mx-auto px-4 text-gray-600 md:px-8 smooth-scroll-section">
                <div className="max-w-2xl mx-auto space-y-3 sm:text-center">
                    <h2 className="text-gray-800 text-3xl font-semibold sm:text-4xl">
                        The operating system for real estate
                    </h2>
                    <p>
                        Built for the next generation of property management
                    </p>
                </div>
                <div className="mt-12">
                    <ul className="grid gap-y-8 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
                        {
                            features.map((item, idx) => (
                                <li key={idx}>
                                    <h4 className="text-lg text-gray-800 font-semibold">
                                        {item.title}
                                    </h4>
                                    <p className="mt-3">
                                        {item.desc}
                                    </p>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </SectionWrapper>
    )
}

export default ToolKit