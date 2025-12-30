import Head from "next/head"
import Script from "next/script"
import { useEffect } from "react"
import Footer from "./ui/Footer"
import Navbar from "./ui/Navbar"

const Layout = ({ children }) => {
    useEffect(() => {
        // Initialize Cal.com after script loads
        const initCal = () => {
            if (typeof window !== "undefined" && window.Cal && window.Cal.ns && window.Cal.ns["30min"]) {
                window.Cal.ns["30min"]("ui", {
                    hideEventTypeDetails: false,
                    layout: "month_view"
                });
            } else {
                setTimeout(initCal, 100);
            }
        };
        setTimeout(initCal, 500);
    }, []);

    return (
        <>
            <Head>
                <title>BRIX - Agentic AI for Real Estate</title>
                <meta name='description' content='BRIX autonomously runs property operations to increase occupancy, collections, and NOI. Turn your Zombie Portfolio into profit with zero headcount.' />
                <meta name='viewport' content='width=device-width, initial-scale=1' />
                <link rel='icon' href='/favicon.ico' />
            </Head>
            <Script
                id="cal-com-script"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
                        (function (C, A, L) { 
                            let p = function (a, ar) { a.q.push(ar); }; 
                            let d = C.document; 
                            C.Cal = C.Cal || function () { 
                                let cal = C.Cal; 
                                let ar = arguments; 
                                if (!cal.loaded) { 
                                    cal.ns = {}; 
                                    cal.q = cal.q || []; 
                                    d.head.appendChild(d.createElement("script")).src = A; 
                                    cal.loaded = true; 
                                } 
                                if (ar[0] === L) { 
                                    const api = function () { p(api, arguments); }; 
                                    const namespace = ar[1]; 
                                    api.q = api.q || []; 
                                    if(typeof namespace === "string"){
                                        cal.ns[namespace] = cal.ns[namespace] || api;
                                        p(cal.ns[namespace], ar);
                                        p(cal, ["initNamespace", namespace]);
                                    } else p(cal, ar); 
                                    return;
                                } 
                                p(cal, ar); 
                            }; 
                        })(window, "https://app.cal.com/embed/embed.js", "init");
                        Cal("init", "30min", {origin:"https://app.cal.com"});
                    `
                }}
            />
            <Navbar />
            <main>{children}</main>
            <Footer />
        </>
    )
}

export default Layout