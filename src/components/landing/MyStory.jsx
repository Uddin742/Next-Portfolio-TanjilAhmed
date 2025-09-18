// src/components/landing/MyStory.jsx
"use client";
import React from "react";
import { FaAnchor, FaBuilding, FaStar } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";

function MyStory() {
    const brands = [
        { name: "Nietzsche", logo: "/assets/nietzsche.png" },
        { name: "FocalPoint", logo: "/assets/focalpoint.png" },
        { name: "Command+R", logo: "/assets/commandr.png" },
        { name: "GlobalBank", logo: "/assets/globalbank.png" },
        { name: "Alt+Shift", logo: "/assets/altshift.png" },
        { name: "Boltshift", logo: "/assets/boltshift.png" },
        { name: "Luminous", logo: "/assets/luminous.png" },
    ];

    return (
        <section className="relative w-full bg-white py-8 overflow-hidden">
            {/* --- DESKTOP VIEW --- */}
            <div className="hidden md:block">
                {/* Top Heading Row */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 mb-35 max-w-6xl mx-auto">
                    <h2 className="text-5xl font-anton text-[#003EEE]">THE JOURNEY SO FAR</h2>
                    <p className="!text-[#333333] w-[700px] leading-relaxed">
                        From growing up at sea with my father, a respected Master Mariner, to
                        leading Interport Group today, my journey has always been anchored in
                        the maritime industry. I am passionate about connecting people,
                        fostering innovation, and driving ethical, efficient shipping
                        practices.
                    </p>
                </div>

                {/* Main Content with World Map */}
                <div className="relative w-full">
                    {/* Background World Map */}
                    <div className="absolute w-full inset-0 flex items-center justify-center z-0">
                        <Image
                            src="/assets/world_map_1.png"
                            alt="World Map"
                            width={1600}
                            height={800}
                            className="w-screen object-contain"
                        />
                    </div>

                    {/* Image + Four Sections */}
                    <div className="relative z-10 flex items-center justify-center">
                        <div className="relative">
                            <Image
                                src="/assets/storyimg_1.jpg"
                                alt="My Story"
                                width={350}
                                height={550}
                                className="w-[350px] h-[550px] object-cover bg-transparent rounded-2xl z-10"
                            />

                            {/* Top-Left Section */}
                            <div className="absolute top-0 -left-64 w-60 text-right">
                                <div className="flex items-center justify-end space-x-3 mb-3">
                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#0AAAFF] to-[#0069A1]">
                                        <FaAnchor className="text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-[#003EEE]">
                                        MARITIME LEGACY
                                    </h3>
                                </div>
                                <p className="text-[#333333] text-sm leading-relaxed">
                                    20+ years of Maritime Heritage. Carrying forward the legacy of
                                    my father, Capt. MAK, through leadership at Interport Group.
                                </p>
                            </div>

                            {/* Bottom-Left Section */}
                            <div className="absolute bottom-0 -left-[320px] w-64 text-left">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-lg uppercase font-bold text-[#003EEE]">
                                        Industry Leadership
                                    </h3>
                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#B780FF] to-[#7713FB] ml-3">
                                        <FaBuilding className="text-white" />
                                    </div>
                                </div>
                                <p className="text-[#333333] text-sm leading-relaxed">
                                    Serving as Director of BSAA, Standing Committee Member at FBCCI,
                                    and part of MACN Bangladesh.
                                </p>
                            </div>

                            {/* Top-Right Section */}
                            <div className="absolute top-0 -right-75 w-70 text-left">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-lg font-bold text-[#003EEE]">
                                        YOUTH EMPOWERMENT
                                    </h3>
                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#00F895] to-[#00A261] ml-3">
                                        <FaUsers className="text-white" />
                                    </div>
                                </div>
                                <p className="text-[#333333] text-sm leading-relaxed">
                                    Founder of YoungShip Bangladesh. Mentoring and empowering the
                                    next generation of maritime professionals.
                                </p>
                            </div>

                            {/* Bottom-Right Section */}
                            <div className="absolute bottom-0 -right-[320px] w-64 text-right">
                                <div className="flex items-center justify-end space-x-3 mb-3">
                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#FFB27D] to-[#EE6100]">
                                        <FaStar className="text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold text-[#003EEE]">BEYOND WORK</h3>
                                </div>
                                <p className="text-[#333333] text-sm leading-relaxed">
                                    A love for football and music nurtures creativity and balance in
                                    life and work.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Button */}
                    <div className="w-full flex justify-center relative z-20 mt-8 ">
                        <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                            <button className="bg-[#1B56FF] text-white px-4 py-2 rounded-full font-medium h-[80%] ml-1.5">
                                My Journey
                            </button>
                            <button className="bg-[#003EEE] px-2 py-2 flex items-center justify-center h-full">
                                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-white">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-black"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 7l-10 10m0-10h10v10" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>

                    <div className="relative w-full flex overflow-hidden mt-12">
                        {/* Left gradient */}
                        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-white to-transparent z-20"></div>

                        <Marquee

                            className="w-full"
                            style={{ "--duration": "30s" }}
                        >
                            {brands.map((brand, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 w-[200px] flex items-center space-x-3 px-4 py-3 bg-transparent text-[#333333]"
                                >
                                    <Image
                                        src={brand.logo}
                                        alt={brand.name}
                                        width={24}
                                        height={24}
                                        className={`object-contain ${brand.name === "GlobalBank" ? "brightness-0" : ""
                                            }`}
                                    />
                                    <span className="font-medium">{brand.name}</span>
                                </div>
                            ))}
                        </Marquee>

                        {/* Right gradient */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-white to-transparent z-20"></div>
                    </div>







                </div>
            </div>

            {/* --- MOBILE VIEW --- */}
            <div className="md:hidden flex flex-col w-full space-y-6 px-4">
                <h2 className="text-4xl font-extrabold text-[#003EEE] font-anton text-left">
                    MY STORY
                </h2>
                <p className="text-sm text-[#333333] text-right leading-relaxed">
                    From growing up at sea with my father, a respected Master Mariner, to
                    leading Interport Group today, my journey has always been anchored in
                    the maritime industry. I am passionate about connecting people,
                    fostering innovation, and driving ethical, efficient shipping
                    practices.
                </p>

                {/* Sections stacked for mobile */}
                <div className="flex flex-col space-y-4">
                    {/* Maritime Legacy */}
                    <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-gradient-to-br from-[#0AAAFF] to-[#0069A1]">
                            <FaAnchor className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg  text-[#003EEE] font-anton mb-1">
                                MARITIME LEGACY
                            </h3>
                            <p className="text-sm text-[#333333] leading-relaxed">
                                20+ years of Maritime Heritage. Carrying forward the legacy of my father, Capt. MAK, through leadership at Interport Group.
                            </p>
                        </div>
                    </div>

                    {/* Youth Empowerment */}
                    <div className="flex items-start space-x-3 justify-end">
                        <div className="text-right">
                            <h3 className="text-lg  text-[#003EEE] font-anton mb-1">
                                YOUTH EMPOWERMENT
                            </h3>
                            <p className="text-sm text-[#333333] leading-relaxed">
                                Founder of YoungShip Bangladesh. Mentoring and empowering the next generation of maritime professionals.
                            </p>
                        </div>
                        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-gradient-to-br from-[#00F895] to-[#00A261]">
                            <FaUsers className="text-white" />
                        </div>
                    </div>

                    {/* Center Image */}
                    <div className="flex justify-center">
                        <Image
                            src="/assets/storyimg_1.jpg"
                            alt="My Story"
                            width={300}
                            height={450}
                            className="rounded-2xl object-cover"
                        />
                    </div>

                    {/* Industry Leadership */}
                    <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-gradient-to-br from-[#B780FF] to-[#7713FB]">
                            <FaBuilding className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg  text-[#003EEE] font-anton mb-1">
                                INDUSTRY LEADERSHIP
                            </h3>
                            <p className="text-sm text-[#333333] leading-relaxed">
                                Serving as Director of BSAA, Standing Committee Member at FBCCI, and part of MACN Bangladesh.
                            </p>
                        </div>
                    </div>

                    {/* Beyond Work */}
                    <div className="flex items-start space-x-3 justify-end">
                        <div className="text-right">
                            <h3 className="text-lg  text-[#003EEE] font-anton mb-1">
                                BEYOND WORK
                            </h3>
                            <p className="text-sm text-[#333333] leading-relaxed">
                                A love for football and music nurtures creativity and balance in life and work.
                            </p>
                        </div>
                        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-gradient-to-br from-[#FFB27D] to-[#EE6100]">
                            <FaStar className="text-white" />
                        </div>
                    </div>

                    {/* Button */}
                    <div className="flex justify-center">
                        <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                            <button className="bg-[#1B56FF] text-white px-3 py-2 rounded-full font-medium h-full">
                                My Journey
                            </button>
                            <button className="bg-[#003EEE] px-2 py-2 flex items-center justify-center h-full">
                                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-white">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4 text-black"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 7l-10 10m0-10h10v10" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="relative w-full flex overflow-hidden mt-12">
                    {/* Left gradient */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-white to-transparent z-20"></div>

                    <Marquee

                        className="w-full"
                        style={{ "--duration": "30s" }}
                    >
                        {brands.map((brand, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-[200px] flex items-center space-x-3 px-4 py-3 bg-transparent text-[#333333]"
                            >
                                <Image
                                    src={brand.logo}
                                    alt={brand.name}
                                    width={24}
                                    height={24}
                                    className={`object-contain ${brand.name === "GlobalBank" ? "brightness-0" : ""
                                        }`}
                                />
                                <span className="font-medium">{brand.name}</span>
                            </div>
                        ))}
                    </Marquee>

                    {/* Right gradient */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-white to-transparent z-20"></div>
                </div>
            </div>
        </section>
    );
}

export default MyStory;
