"use client";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";

export default function Event() {
    // Event images in an array
    const eventImages = [
        "/assets/conf.png",
        "/assets/conf2.png",
        "/assets/conf3.png",
        "/assets/conf.png",
        "/assets/conf2.png",
        "/assets/conf3.png",
        "/assets/conf.png",
        "/assets/conf2.png",
        "/assets/conf3.png",
    ];

    const [expanded, setExpanded] = useState(false); // toggle expand/collapse
    const sectionRef = useRef(null);

    const handleToggle = () => {
        if (expanded) {
            // collapse back up smoothly
            sectionRef.current.scrollIntoView({ behavior: "smooth" });
        }
        setExpanded(!expanded);
    };

    return (
        <div className="relative w-full min-h-screen">
            {/* Full-width Background with auto height (Desktop vs Mobile) */}
            <div className="absolute top-0 left-0 w-full -z-10">
                {/* Desktop Background */}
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
                {/* Mobile Background */}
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
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-2">
                    <h1 className="text-[45px] md:text-[60px] uppercase font-anton leading-tight max-sm:text-center">
                        Forums, Connections & Shared Insights
                    </h1>
                    <p className="text-sm md:text-lg max-w-xl md:text-right opacity-90 max-sm:text-center">
                        Engage. Learn. Grow.<br />
                        I actively take part in leading forums, webinars, and industry
                        discussions that bring together experts, innovators, and changemakers from different
                        trade organizations and associations. These platforms allow me to stay at the forefront
                        of new trends, exchange ideas with thought leaders, and explore innovative solutions
                        shaping the next generation.
                    </p>
                </div>
            </div>

            {/* ==== Recent Events Section ==== */}
            <section className="relative w-[80%] mx-auto py-16 mt-50">
                <h2 className="text-3xl md:text-[50px] text-[#003EEE] text-center font-anton mb-12">
                    Recent Events
                </h2>

                {/* Event Cards */}
                <div className="space-y-10">
                    {/* Event Card 1 */}
                    <div className="flex flex-col md:flex-row bg-transparent rounded-xl overflow-hidden">
                        <div className="w-full md:w-1/6 flex flex-col items-center justify-center p-4">
                            <p className="uppercase text-[25px]">August</p>
                            <div className="md:w-10 w-25 md:-ml-12 border-b-5 border-blue-600 my-2"></div>
                            <p className="text-[80px] font-bold">26</p>
                        </div>
                        <div className="w-full md:w-1/3 relative min-h-[200px]">
                            <Image
                                src="/assets/event1.png"
                                alt="Event"
                                fill
                                className="object-cover rounded-2xl"
                            />
                        </div>
                        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center text-gray-500 text-sm mb-2">
                                    <MapPin className="w-4 h-4 mr-2 text-[#003EEE]" />
                                    Dhaka, Bangladesh
                                </div>
                                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 line-clamp-2 sm:line-clamp-none">
                                    Bangladesh: Recent Claims Development And Guidelines For Mitigating Claims
                                </h3>
                                <p className="text-sm text-gray-600 mb-1 truncate sm:whitespace-normal">
                                    1015 Bohoddar Haat convention Hall, Chottogram
                                </p>
                                <p className="text-sm text-gray-600 line-clamp-2 sm:line-clamp-none">
                                    The Mongla Port Authority honoured Interport Ship Agents Ltd for
                                    handling the highest numbers of merchant vessels at Mongla Port
                                    including highest number of merchant LPG vessels as shipping
                                    agent for the fiscal year 2020-21.
                                </p>
                            </div>
                            <Link href="/singleevent">
                                <button className="mt-4 px-5 py-2 bg-white text-[#003EEE] border-2 border-[#003EEE] hover:text-white rounded-full hover:bg-[#1B56FF] transition self-start sm:self-start max-sm:self-center cursor-pointer">
                                    View Details
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Event Card 2 */}
                    <div className="flex flex-col md:flex-row bg-transparent rounded-xl overflow-hidden">
                        <div className="w-full md:w-1/6 flex flex-col items-center justify-center p-4">
                            <p className="uppercase text-[25px]">August</p>
                            <div className="md:w-10 w-25 md:-ml-12 border-b-5 border-blue-600 my-2"></div>
                            <p className="text-[80px] font-bold">14</p>
                        </div>
                        <div className="w-full md:w-1/3 relative min-h-[200px]">
                            <Image
                                src="/assets/event2.png"
                                alt="Event"
                                fill
                                className="object-cover rounded-2xl"
                            />
                        </div>
                        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center text-gray-500 text-sm mb-2">
                                    <MapPin className="w-4 h-4 mr-2 text-[#003EEE]" />
                                    Chattogram, Bangladesh
                                </div>
                                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 line-clamp-2 sm:line-clamp-none">
                                    Port Operations & Efficiency Workshop
                                </h3>
                                <p className="text-sm text-gray-600 mb-1 truncate sm:whitespace-normal">
                                    Chittagong Port Auditorium
                                </p>
                                <p className="text-sm text-gray-600 line-clamp-2 sm:line-clamp-none">
                                    A forum bringing together port officials, agents, and logistic
                                    companies to share insights and strategies for improving port
                                    efficiency in Bangladesh.
                                </p>
                            </div>
                            <button className="mt-4 px-5 py-2 bg-white text-[#003EEE] border-2 border-[#003EEE] hover:text-white rounded-full hover:bg-[#1B56FF] transition self-start sm:self-start max-sm:self-center">
                                View Details
                            </button>
                        </div>
                    </div>

                    {/* Event Card 3 */}
                    <div className="flex flex-col md:flex-row bg-transparent rounded-xl overflow-hidden">
                        <div className="w-full md:w-1/6 flex flex-col items-center justify-center p-4">
                            <p className="uppercase text-[25px]">August</p>
                            <div className="md:w-10 w-25 md:-ml-12 border-b-5 border-blue-600 my-2"></div>
                            <p className="text-[80px] font-bold">05</p>
                        </div>
                        <div className="w-full md:w-1/3 relative min-h-[200px]">
                            <Image
                                src="/assets/event3.png"
                                alt="Event"
                                fill
                                className="object-cover rounded-2xl"
                            />
                        </div>
                        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center text-gray-500 text-sm mb-2">
                                    <MapPin className="w-4 h-4 mr-2 text-[#003EEE]" />
                                    Copenhagen, Denmark
                                </div>
                                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 line-clamp-2 sm:line-clamp-none">
                                    Global Maritime Sustainability Summit
                                </h3>
                                <p className="text-sm text-gray-600 mb-1 truncate sm:whitespace-normal">
                                    Copenhagen Business School, Main Hall
                                </p>
                                <p className="text-sm text-gray-600 line-clamp-2 sm:line-clamp-none">
                                    International summit addressing green shipping practices,
                                    sustainable logistics, and leadership in maritime industries.
                                </p>
                            </div>
                            <button className="mt-4 px-5 py-2 bg-white text-[#003EEE] border-2 border-[#003EEE] hover:text-white rounded-full hover:bg-[#1B56FF] transition self-start sm:self-start max-sm:self-center">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>

            </section>

            {/* ==== More Events Section ==== */}
            <section ref={sectionRef} className="relative w-[80%] mx-auto py-16">
                <h2 className="text-3xl md:text-[50px] text-[#003EEE] text-center font-anton mb-12">
                    More Events
                </h2>

                <div
                    className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-700 overflow-hidden`}
                    style={{
                        maxHeight: expanded ? "2000px" : "1050px", // adjust based on row height
                    }}
                >
                    {eventImages.map((img, idx) => (
                        <div
                            key={idx}
                            className="rounded-xl overflow-hidden transform transition hover:scale-105"
                        >
                            <Image
                                src={img}
                                alt={`Event ${idx + 1}`}
                                width={400}
                                height={300}
                                className="w-full object-cover"
                            />
                        </div>
                    ))}
                </div>

                <div className="mt-10 flex justify-center">
                    <button
                        onClick={handleToggle}
                        className="px-8 py-3 bg-[#003EEE] text-white rounded-full hover:bg-[#1B56FF] transition"
                    >
                        {expanded ? "Show Less" : "Load More"}
                    </button>
                </div>
            </section>
        </div>
    );
}
