import Image from 'next/image'
import kw from '../../../public/logos/kw.png'
import serhant from '../../../public/logos/serhant.webp'
import tcs from '../../../public/logos/tcs.png'
import ugam from '../../../public/logos/ugam.webp'
import hsbc from '../../../public/logos/hsbc.png'
import azure from '../../../public/logos/azure.svg'
import empire from '../../../public/logos/empire.webp'

const logos = [
    {
        src: kw,
        alt: "Keller Williams"
    },
    {
        src: serhant,
        alt: "Serhant"
    },
    {
        src: tcs,
        alt: "TCS"
    },
    {
        src: hsbc,
        alt: "HSBC"
    },
    {
        src: ugam,
        alt: "Ugam"
    },
    {
        src: azure,
        alt: "Azure"
    },
    {
        src: empire,
        alt: "Empire",
        isSmaller: true
    },
]

// Duplicate logos for seamless infinite scroll
const duplicatedLogos = [...logos, ...logos]


const LogoGrid = () => (
    <div className="py-12">
        <div className="custom-screen">
            <h2 className="font-semibold text-sm text-gray-600 text-center">
                SUBTLE PARTNERS, SERIOUS RESULTS
            </h2>
            <div className="mt-8 relative overflow-hidden">
                {/* Gradient fade on left */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none"></div>
                {/* Gradient fade on right */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white to-transparent z-10 pointer-events-none"></div>
                
                <div className="logo-carousel">
                    <ul className="flex items-center gap-x-12 md:gap-x-16 animate-scroll">
                        {
                            duplicatedLogos.map((item, idx) => (
                                <li key={idx} className="flex items-center justify-center flex-shrink-0">
                                    <Image 
                                        src={item.src} 
                                        alt={item.alt}
                                        width={item.isSmaller ? 100 : 120}
                                        height={item.isSmaller ? 50 : 60}
                                        className="object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                                        style={{ maxWidth: item.isSmaller ? '110px' : '140px', height: 'auto' }}
                                    />
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    </div>
)

export default LogoGrid