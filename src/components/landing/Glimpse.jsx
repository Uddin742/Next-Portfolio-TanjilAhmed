// src/components/landing/Glimpse.jsx
"use client";
import React from "react";
import Image from "next/image";

function Glimpse() {
    return (
        <section className="relative w-full">
            {/* First full-width background */}
            <div className="w-full max-h-[300px] overflow-hidden relative z-0">
                <Image
                    src="/assets/waves_2.png"
                    alt="First Background"
                    width={1920}
                    height={300}
                    className="w-full h-full object-cover"
                    priority
                />
            </div>

            {/* Second background container */}
            <div className="relative -mt-25  w-full z-10">
                {/* Background image */}
                <div className="absolute inset-0 w-full h-full">
                    <Image
                        src="/assets/waves_1.png"
                        alt="Second Background"
                        fill
                        className="object-top object-cover w-full h-full"
                        priority
                    />
                </div>

                {/* Cards wrapper */}
                <div className="relative z-20 px-4 sm:px-6 md:px-8 pt-36 pb-12 max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[1200px] sm:min-h-0">
                    <h2 className="absolute max-sm:top-15 top-4 right-4 md:right-8 text-white font-bold text-xl md:text-2xl z-30 text-right">
                        A GLIMPSE OF THE WAVES I'VE MADE
                    </h2>

                    {/* First Row */}
                    <div className="col-span-1 lg:col-span-2 rounded-xl shadow-lg overflow-hidden h-64 sm:h-72 lg:h-85">
                        <video
                            src="/assets/impactvid.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-64 sm:h-72 lg:h-85 relative">
                        <h2
                            className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#0032BF]"
                            style={{ transform: "scaleY(2)" }}
                        >
                            25<sup>+</sup>
                        </h2>
                        <Image
                            src="/assets/globe.png"
                            alt="Small Image"
                            width={64}
                            height={64}
                            className="absolute rounded-2xl top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 object-contain"
                        />
                        <div className="mt-auto">
                            <h4 className="text-sm font-semibold">Global Trade Routes Optimized</h4>
                            <p className="text-xs text-gray-600 mt-1">
                                Delivered efficient, cost-saving logistics solutions worldwide.
                            </p>
                        </div>
                    </div>

                    {/* Second Row */}
                    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-64 sm:h-72 lg:h-85 relative">
                        <h2
                            className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#0032BF]"
                            style={{ transform: "scaleY(2)" }}
                        >
                            300<sup>+</sup>
                        </h2>
                        <Image
                            src="/assets/chain.png"
                            alt="Small Image"
                            width={64}
                            height={64}
                            className="absolute rounded-2xl top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 object-contain"
                        />
                        <div className="mt-auto">
                            <h4 className="text-sm font-semibold">Industry Partnerships Built</h4>
                            <p className="text-xs text-gray-600 mt-1">
                                Our subscription-based design service gives you access to a dedicated team.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-xl shadow-lg overflow-hidden h-64 sm:h-72 lg:h-85">
                        <Image
                            src="/assets/award.png"
                            alt="Card"
                            width={440}
                            height={400}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-64 sm:h-72 lg:h-85 relative">
                        <h2
                            className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#0032BF]"
                            style={{ transform: "scaleY(2)" }}
                        >
                            15<sup>+</sup>{" "}
                            <span className="text-lg sm:text-xl lg:text-[30px]">years</span>
                        </h2>
                        <Image
                            src="/assets/compass.png"
                            alt="Small Image"
                            width={64}
                            height={64}
                            className="absolute rounded-2xl top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 object-contain"
                        />
                        <div className="mt-auto">
                            <h4 className="text-sm font-semibold">Leadership at Sea and Beyond</h4>
                            <p className="text-xs text-gray-600 mt-1">
                                Proven expertise in operations, strategy, and entrepreneurship.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom white gradient */}
                <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-white to-transparent"></div>
            </div>
        </section>
    );
}

export default Glimpse;
