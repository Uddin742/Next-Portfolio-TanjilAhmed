// src/components/landing/Impact.jsx
"use client";
import React from "react";
import Image from "next/image";

function Impact() {
    return (
        <section className="relative w-full bg-white py-16">
            {/* Top-left floating image */}
            <div className="absolute top-0 left-0 w-32 h-32 ">
                <Image
                    src="/assets/topleft.png"
                    alt="Top Left"
                    width={128}
                    height={128}
                    className="object-contain"
                />
            </div>

            {/* Centered container */}
            <div className="max-w-[1200px] mx-auto px-8 ">
                {/* Heading */}
                <div className="flex items-center justify-between mb-8 ">
                    <h2 className="text-3xl font-bold text-[#003EEE] z-10">
                        COLLABORATIONS & ASSOCIATIONS
                    </h2>
                </div>

                {/* Cards */}
                <div>
                    {/* Desktop grid */}
                    <div className="hidden md:grid grid-cols-3 gap-6">
                        <div className="rounded-xl shadow-lg overflow-hidden">
                            <Image
                                src="/assets/ant.png"
                                alt="Impact 1"
                                width={400}
                                height={300}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="rounded-xl shadow-lg overflow-hidden">
                            <Image
                                src="/assets/interport.png"
                                alt="Impact 2"
                                width={400}
                                height={300}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="rounded-xl shadow-lg overflow-hidden">
                            <Image
                                src="/assets/young.png"
                                alt="Impact 3"
                                width={400}
                                height={300}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Mobile horizontal scroll */}
                    <div className="flex md:hidden space-x-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
                        <div className="min-w-[80%] snap-center rounded-xl shadow-lg overflow-hidden">
                            <Image
                                src="/assets/ant.png"
                                alt="Impact 1"
                                width={400}
                                height={300}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="min-w-[80%] snap-center rounded-xl shadow-lg overflow-hidden">
                            <Image
                                src="/assets/interport.png"
                                alt="Impact 2"
                                width={400}
                                height={300}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="min-w-[80%] snap-center rounded-xl shadow-lg overflow-hidden">
                            <Image
                                src="/assets/young.png"
                                alt="Impact 3"
                                width={400}
                                height={300}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Button Section */}
            <div className="w-full flex justify-center relative z-20 mt-8">
                <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                    {/* Left capsule */}
                    <button className="bg-[#1B56FF] text-white px-6 py-3 rounded-full font-medium h-full">
                        My Impact
                    </button>

                    {/* Right arrow capsule */}
                    <button className="bg-[#003EEE] px-4 py-3 flex items-center justify-center h-full">
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-white">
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
        </section>
    );
}

export default Impact;
