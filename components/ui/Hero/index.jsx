import NavLink from "../NavLink"

const Hero = () => {
    const handleSmoothScroll = (e, path) => {
        if (path.startsWith('#')) {
            e.preventDefault()
            const targetId = path.substring(1)
            const targetElement = document.getElementById(targetId)
            
            if (targetElement) {
                const headerOffset = 80
                const elementPosition = targetElement.getBoundingClientRect().top
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                })
            }
        }
    }

    return (
    <section>
        <div className="custom-screen py-28 text-gray-600">
            <div className="space-y-5 max-w-4xl mx-auto text-center">
                <h1 className="text-4xl text-gray-800 font-extrabold mx-auto sm:text-6xl">
                    Agentic AI for Real Estate
                </h1>
                <p className="max-w-xl mx-auto">
                    Turn operational chaos into compounding returns.
BRIX autonomously runs property operations to increase occupancy, collections, and NOI.
                </p>
                <div className="flex items-center justify-center gap-x-3 font-medium text-sm">
                    <button
                        data-cal-link="yusuf-fakhriddinov-8zgkh5/30min"
                        data-cal-namespace="30min"
                        data-cal-config='{"layout":"month_view"}'
                        className="py-2.5 px-4 text-center rounded-lg duration-150 text-white bg-gray-800 hover:bg-gray-600 active:bg-gray-900"
                    >
                        Book a demo
                    </button>
                    <NavLink
                        href="#cta"
                        className="text-gray-700 border hover:bg-gray-50"
                        scroll={false}
                        onClick={(e) => handleSmoothScroll(e, "#cta")}
                    >
                        Learn more
                    </NavLink>
                </div>
            </div>
        </div>
    </section>
    )
}

export default Hero