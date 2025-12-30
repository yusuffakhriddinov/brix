import SectionWrapper from "../../SectionWrapper"

const Testimonials = () => {

    const testimonials = [
        {
            avatar: "/arham.png",
            name: "Arham Hanif, NYC",
            title: "Property Owner",
            quote: "We're piloting BRIX on 50 of our worst units, the ones that were bleeding money. Even in early beta, their autonomous lease renewal system is already negotiating better rates than our human team. The product isn't fully built yet, but the vision is clear: this will save our margins."
        },
        {
            avatar: "/ethan.jpeg",
            name: "Ethan Harris, Upstate NY",
            title: "Empire Real Estate Agent",
            quote: "We're testing BRIX on our zombie portfolio while they're still building features. Even with the product in development, their computer vision is catching fake maintenance requests we would've paid for. Once it's fully built, this will be the infrastructure that powers our entire operation."
        },
    ]

    return (
        <SectionWrapper className="pb-0">
            <div id="testimonials" className="max-w-screen-xl mx-auto px-4 md:px-8 smooth-scroll-section">
                <div className="max-w-2xl sm:text-center md:mx-auto">
                    <h2 className="text-gray-800 text-3xl font-semibold sm:text-4xl">
                        Trusted by industry leaders
                    </h2>
                    <p className="mt-3 text-gray-600">
                        See how property managers and real estate firms are reclaiming NOI with BRIX.
                    </p>
                </div>
                <div className="mt-12">
                    <ul className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                        {
                            testimonials.map((item, idx) => (
                                <li key={idx} className="bg-white border p-4 rounded-xl flex-1 min-w-[300px] max-w-md">
                                    <figure>
                                        <div className="flex items-center gap-x-4">
                                            <img src={item.avatar} className="w-14 h-14 object-cover rounded-full" alt={item.name} />
                                            <div>
                                                <span className="block text-gray-800 font-semibold">{item.name}</span>
                                                <span className="block text-gray-600 text-sm mt-0.5">{item.title}</span>
                                            </div>
                                        </div>
                                        <blockquote>
                                            <p className="mt-6 text-gray-700">
                                                {item.quote}
                                            </p>
                                        </blockquote>
                                    </figure>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </SectionWrapper>
    )
}

export default Testimonials