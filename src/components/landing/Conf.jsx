"use client";
import React from "react";
import Image from "next/image";

function Conf() {
    return (
        <section className="relative w-full">
            {/* Desktop backgrounds */}
            <div className="hidden md:block">
                {/* First full-width background */}
                <div className="w-full max-h-[300px] overflow-hidden">
                    <Image
                        src="/assets/waves_2.png"
                        alt="First Background"
                        width={1920}
                        height={300}
                        className="w-full h-full object-cover"
                        priority
                    />
                </div>

                {/* Second full-width background overlapping the first */}
                <div className="relative -mt-24 w-full max-h-[750px] overflow-hidden">
                    <Image
                        src="/assets/waves_1.png"
                        alt="Second Background"
                        width={1920}
                        height={750}
                        className="w-full h-full object-cover"
                    />

                    {/* ---- Centered content forced on top ---- */}
                    <div className="absolute inset-0 z-20 flex flex-col">
                        <div className="max-w-[1200px] mx-auto px-8 w-full">
                            {/* Heading + Button */}
                            <div className="flex items-center justify-between mb-8 mt-12">
                                <h2 className="text-3xl font-bold text-white uppercase">
                                    Conferences & Stages I’ve Joined
                                </h2>

                                {/* ---- Button Section ---- */}
                                <div className="relative z-20">
                                    <div className="flex items-center rounded-full overflow-hidden bg-white shadow-lg">
                                        {/* Left "See All Updates" capsule */}
                                        <button className="bg-[#1B56FF] text-white px-6 py-4 rounded-full font-medium h-full">
                                            See All Updates
                                        </button>

                                        {/* Right arrow capsule */}
                                        <button className="bg-white px-4 py-3 flex items-center justify-center h-full">
                                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-4 w-4 text-black"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth={2}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M17 7l-10 10m0-10h10v10"
                                                    />
                                                </svg>
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Row of three blog image cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="rounded-xl  overflow-hidden">
                                    <Image
                                        src="/assets/conf.png"
                                        alt="Blog 1"
                                        width={400}
                                        height={300}
                                        className="w-full object-cover"
                                    />
                                </div>

                                <div className="rounded-xl  overflow-hidden">
                                    <Image
                                        src="/assets/conf2.png"
                                        alt="Blog 2"
                                        width={400}
                                        height={300}
                                        className="w-full object-cover"
                                    />
                                </div>

                                <div className="rounded-xl  overflow-hidden">
                                    <Image
                                        src="/assets/conf3.png"
                                        alt="Blog 3"
                                        width={400}
                                        height={300}
                                        className="w-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom white gradient */}
                    <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-white to-transparent"></div>
                </div>
            </div>

            {/* Mobile version */}
            <div className="md:hidden relative w-full">
                {/* Background image for mobile */}
                <Image
                    src="/assets/forumbg.png"
                    alt="Mobile Background"
                    width={1080}
                    height={1200}
                    className="w-full h-full object-cover"
                />

                {/* Overlay content */}
                <div className="absolute inset-0 z-20 flex flex-col px-6 py-10">
                    <h2 className="text-2xl font-bold text-white uppercase mb-6 text-center">
                        Conferences & Stages I’ve Joined
                    </h2>

                    {/* Cards stacked */}
                    <div className="grid grid-cols-1 gap-6 flex-1">
                        <div className="rounded-xl  overflow-hidden">
                            <Image
                                src="/assets/conf.png"
                                alt="Blog 1"
                                width={400}
                                height={300}
                                className="w-full object-cover"
                            />
                        </div>

                        <div className="rounded-xl  overflow-hidden">
                            <Image
                                src="/assets/conf2.png"
                                alt="Blog 2"
                                width={400}
                                height={300}
                                className="w-full object-cover"
                            />
                        </div>

                        <div className="rounded-xl  overflow-hidden">
                            <Image
                                src="/assets/conf3.png"
                                alt="Blog 3"
                                width={400}
                                height={300}
                                className="w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Button at the bottom */}
                    <div className="mt-8 flex justify-center">
                        <div className="flex items-center rounded-full overflow-hidden bg-white shadow-lg">
                            {/* Left "See All Updates" capsule */}
                            <button className="bg-[#1B56FF] text-white px-6 py-4 rounded-full font-medium h-full">
                                See All Updates
                            </button>

                            {/* Right arrow capsule */}
                            <button className="bg-white px-4 py-3 flex items-center justify-center h-full">
                                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-black"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M17 7l-10 10m0-10h10v10"
                                        />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Conf;
