import SectionWrapper from "../../SectionWrapper"
import ctaImage from "../../../public/cta-image.jpg"
import Image from "next/image"

const CTA = () => {
    return (
        <SectionWrapper id="cta" className="pb-0 smooth-scroll-section">
            <div className="custom-screen">
                <div className="items-center gap-x-12 lg:flex">
                    <div className="flex-1 sm:hidden lg:block">
                        <Image src={ctaImage} className="rounded-lg md:max-w-lg" alt="Create Successful Business Models with Our IT Solutions" />
                    </div>
                    <div className="max-w-xl mt-6 md:mt-0 lg:max-w-2xl">
                        <h2 className="text-gray-800 text-3xl font-semibold sm:text-4xl">
                            Turn your Zombie Portfolio into profit
                        </h2>
                        <p className="mt-3 text-gray-600">
                            Every property manager has a bottom 20% of units that generate 80% of headaches but only 20% of revenue. Give us your 200 worst units—the ones your staff hates, the ones that lose money. We'll run them on BRIX. If we fail, you lost nothing but a headache. If we succeed, we turn your trash into pure profit.
                        </p>
                        <button
                            data-cal-link="yusuf-fakhriddinov-8zgkh5/30min"
                            data-cal-namespace="30min"
                            data-cal-config='{"layout":"month_view"}'
                            className="inline-block mt-4 font-medium text-sm text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 py-2.5 px-4 text-center rounded-lg duration-150"
                        >
                            Hand over your zombie portfolio
                        </button>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}

export default CTA