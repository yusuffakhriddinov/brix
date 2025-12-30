import SectionWrapper from "../../SectionWrapper"
import NavLink from "../NavLink"

const FooterCTA = () => (
    <SectionWrapper>
        <div className="custom-screen">
            <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-gray-800 text-3xl font-semibold sm:text-4xl">
                    Reclaim billions in lost NOI
                </h2>
                <p className="mt-3 text-gray-600">
                    With interest rates doubling and labor costs skyrocketing, traditional property management is breaking. BRIX is the only way to keep your assets viable. We're not selling software—we're a life-raft for your margins.
                </p>
                <button
                    data-cal-link="yusuf-fakhriddinov-8zgkh5/30min"
                    data-cal-namespace="30min"
                    data-cal-config='{"layout":"month_view"}'
                    className="mt-4 inline-block font-medium text-sm text-white bg-gray-800 hover:bg-gray-600 active:bg-gray-900 py-2.5 px-4 text-center rounded-lg duration-150"
                >
                    Book a demo
                </button>
            </div>
        </div>
    </SectionWrapper>
)

export default FooterCTA