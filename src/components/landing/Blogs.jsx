// src/components/landing/Blogs.jsx
"use client";
import React from "react";
import Image from "next/image";

function Blogs() {
    return (
        <section className="relative w-full bg-white py-16">
            {/* Top-right floating image */}
            <Image
                src="/assets/topright.png"
                alt="Top Right"
                width={128}
                height={128}
                className="absolute top-0 right-0 w-32 h-32 object-contain z-10"
            />

            {/* Centered container */}
            <div className="max-w-[1200px] mx-auto px-8">
                {/* Heading + Button (desktop only) */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-[#003EEE]">MY BLOGS</h2>

                    {/* ---- Button Section (desktop only) ---- */}
                    <div className="relative z-20 hidden md:flex">
                        <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                            {/* Left "See All Updates" capsule */}
                            <button className="bg-[#1B56FF] text-white px-6 py-3 rounded-full font-medium h-full">
                                See All Updates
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
                </div>

                {/* Row of three blog image cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-xl shadow-lg overflow-hidden">
                        <Image
                            src="/assets/blog1.png"
                            alt="Blog 1"
                            width={400}
                            height={250}
                            className="w-full object-cover"
                        />
                    </div>

                    <div className="rounded-xl shadow-lg overflow-hidden">
                        <Image
                            src="/assets/blog2.png"
                            alt="Blog 2"
                            width={400}
                            height={250}
                            className="w-full object-cover"
                        />
                    </div>

                    <div className="rounded-xl shadow-lg overflow-hidden">
                        <Image
                            src="/assets/blog3.png"
                            alt="Blog 3"
                            width={400}
                            height={250}
                            className="w-full object-cover"
                        />
                    </div>
                </div>

                {/* ---- Button Section (mobile only, bottom) ---- */}
                <div className="relative z-20 flex justify-center mt-8 md:hidden">
                    <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                        {/* Left "See All Updates" capsule */}
                        <button className="bg-[#1B56FF] text-white px-6 py-3 rounded-full font-medium h-full">
                            See All Updates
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
            </div>
        </section>
    );
}

export default Blogs;
