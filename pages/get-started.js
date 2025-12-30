import Head from "next/head";
import Script from "next/script";
import { useEffect } from "react";

export default function GetStarted() {
  useEffect(() => {
    // Wait for Cal.com script to load and initialize
    const initCal = () => {
      if (typeof window !== "undefined" && window.Cal && window.Cal.ns && window.Cal.ns["30min"]) {
        window.Cal.ns["30min"]("ui", {
          hideEventTypeDetails: false,
          layout: "month_view"
        });
      } else {
        // Retry if Cal is not loaded yet
        setTimeout(initCal, 100);
      }
    };

    // Initialize after a short delay to ensure script is loaded
    setTimeout(initCal, 500);
  }, []);

  return (
    <>
      <Head>
        <title>Book a Demo - BRIX</title>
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
      <div className='pt-28 pb-12'>
        <div className='custom-screen text-gray-600'>
          <div className='max-w-2xl mx-auto text-center'>
            <h1 className='text-gray-800 text-3xl font-semibold sm:text-4xl'>
              Hand over your Zombie Portfolio
            </h1>
            <p className='mt-3'>
              Ready to turn your unprofitable units into profit? Get in touch with our team to learn how BRIX can automate your property operations. Or reach us directly at{" "}
              <a
                href='mailto:hello@brix.ai'
                target='_blank'
                rel='noreferrer'
                className='text-indigo-600 hover:text-indigo-400 font-medium duration-150'>
                hello@brix.ai.
              </a>
            </p>
            <div className='mt-8'>
              <button
                data-cal-link="yusuf-fakhriddinov-8zgkh5/30min"
                data-cal-namespace="30min"
                data-cal-config='{"layout":"month_view"}'
                className='px-6 py-3 text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-600 rounded-lg font-medium duration-150 ring-offset-2 ring-indigo-600 focus:ring'>
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
