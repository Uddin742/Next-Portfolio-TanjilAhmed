"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";


export default function Blog() {
    const [showAll, setShowAll] = useState(false);

    const blogImages = [
        "/assets/blog1.png",
        "/assets/blog2.png",
        "/assets/blog3.png",
        "/assets/blog1.png",
        "/assets/blog2.png",
        "/assets/blog3.png",
        "/assets/blog1.png",
        "/assets/blog2.png",
        "/assets/blog3.png",
        "/assets/blog1.png",
        "/assets/blog2.png",
        "/assets/blog3.png",
    ];

    return (
        <div className="relative w-full min-h-screen">
            {/* Top Full-width Background (Desktop vs Mobile) */}
            <div className="absolute top-0 left-0 w-full -z-10">
                <div className="hidden md:block">
                    <Image
                        src="/assets/topbg.png"
                        alt="Background"
                        width={1920}
                        height={1080}
                        className="w-full h-auto"
                        priority
                    />
                </div>
                <div className="block md:hidden">
                    <Image
                        src="/assets/mobiletopbg.png"
                        alt="Mobile Background"
                        width={1080}
                        height={1020}
                        className="w-full h-auto"
                        priority
                    />
                </div>
            </div>

            {/* Overlay Text at the top */}
            <div className="relative w-full px-6 md:px-24 pt-16 text-white z-10">
                <p className="text-sm md:text-base !text-left opacity-90 max-sm:hidden">Blog</p>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-2">
                    <h1 className="text-[45px] md:text-[60px] uppercase font-anton leading-tight max-sm:text-center">
                        REFLECTIONS <br className="block md:hidden" /> Along the way
                    </h1>
                    <p className="text-sm md:text-lg max-w-xl md:text-right opacity-90 max-sm:text-center">
                        A space for sharing my knowledge, lessons, and perspectives on
                        maritime affairs, leadership, and personal growth.
                    </p>
                </div>
            </div>

            {/* Blog Preview Container */}
            <Link
                href="/singleblog"
                className="relative z-10 max-w-[90%] h-[450px] mx-auto mt-12 bg-white rounded-xl overflow-hidden shadow-lg flex flex-col md:flex-row group cursor-pointer"
            >


                {/* Left Section: Image */}
                <div className="md:w-1/2 w-full relative min-h-[200px] md:h-full">
                    <Image
                        src="/assets/blogtop.png"
                        alt="Blog Cover"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Right Section: Blog Content */}
                <div className="md:w-1/2 w-full p-6 md:p-8 flex flex-col justify-between">
                    <div>
                        <h2 className="text-xl md:text-2xl font-bold text-gray-900
                line-clamp-2 md:line-clamp-none
                ">
                            My thoughts on the Blue Economy of Bangladesh (Shipowner&apos;s perspective)
                        </h2>
                        <p className="text-gray-700 mt-4 text-sm md:text-base leading-relaxed
                line-clamp-3 md:line-clamp-none">
                            Blue economy, as the World Bank defines, is the sustainable use
                            of marine resources for economic growth, improved livelihoods,
                            and jobs while preserving the health of ocean ecosystem.. It
                            covers fishing, minerals, shipping and port infrastructure,
                            biotechnology, renewable energy, tourism, ocean governance and
                            education in marine areas. Blue ...
                        </p>
                    </div>

                    {/* Footer row with date + arrow */}
                    <div className="flex items-center justify-between mt-6">
                        <span className="text-gray-500 text-sm">Jun 19, 2024</span>
                        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#003EEE] border-[#003EEE] border-2 hover:bg-[#003EEE] hover:text-white transition">
                            <ArrowUpRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

            </Link>


            {/* ==== All Blogs Section with Background ==== */}
            <section className="relative w-[90%] mx-auto py-16 mt-16 overflow-hidden">


                <div className=" mx-auto px-6 md:px-8 relative z-10">
                    {/* Heading */}
                    <h2 className="text-3xl md:text-[60px]  text-[#003EEE] text-center font-anton mb-4">All Blogs</h2>
                    <p className="text-gray-600  mb-10 text-center">
                        A journey through the blue economy, maritime innovation, leadership, and personal
                        development<br />—navigating ideas that shape industries and lives.
                    </p>

                    {/* Grid */}
                    <div
                        className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-500 overflow-hidden ${showAll ? "max-h-[5000px]" : "max-h-[1700px]"
                            }`}
                    >
                        {blogImages.map((src, i) => (
                            <div key={i} className="rounded-xl shadow-lg overflow-hidden">
                                <Image
                                    src={src}
                                    alt={`Blog ${i + 1}`}
                                    width={400}
                                    height={250}
                                    className="w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Load More Button */}
                    <div className="flex justify-center mt-10">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="flex items-center space-x-2 px-6 py-3 bg-[#003EEE] text-white rounded-full shadow-lg hover:bg-[#1B56FF] transition"
                        >
                            <span>{showAll ? "Show Less" : "Load More"}</span>
                            <ChevronDown
                                className={`w-5 h-5 transform transition-transform ${showAll ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
