// src/components/Front.jsx
"use client";
import React from "react";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // for X (Twitter)

function Front() {
    return (
        <>
            <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#003EEE] via-[#6089FF] to-white md:h-screen">

                {/* --- DESKTOP VIEW --- */}
                <div className="absolute inset-0 max-sm:top-[30%] top-[15%]  items-center justify-center z-0">
                    <h1
                        className="w-full text-center font-anton  font-bold text-[37vw] leading-none text-white opacity-10"
                        style={{ backdropFilter: "blur(2.5px)", transform: "scaleY(1)" }}
                    >
                        TANJIL
                    </h1>
                </div>

                <div className="absolute top-[5%] left-1/2 transform -translate-x-1/2 z-10 flex-col items-center justify-center h-[45%] w-[100%] hidden md:flex">
                    <h2
                        className="text-white text-[15vw] font-abold text-center font-anton"
                        style={{ transform: "scaleY(1)" }}
                    >
                        TANJIL AHMED
                    </h2>
                    <div className="flex space-x-4 mt-4 justify-end w-full pr-50">
                        <FaFacebookF className="text-white text-lg cursor-pointer hover:opacity-80" />
                        <FaInstagram className="text-white text-lg cursor-pointer hover:opacity-80" />
                        <FaLinkedinIn className="text-white text-lg cursor-pointer hover:opacity-80" />
                        <FaXTwitter className="text-white text-lg cursor-pointer hover:opacity-80" />
                    </div>
                </div>

                <div className="absolute inset-0 items-end justify-center hidden md:flex z-10">
                    <Image
                        src="/assets/tanjil_front_1.png"
                        alt="Tanjil"
                        width={600}
                        height={800}
                        className="h-[80%] object-contain relative"
                        priority
                    />
                    <div className="absolute left-45 top-1/2 -translate-y-1/2 w-[25%] text-sm uppercase leading-relaxed text-white font-medium z-20">
                        <p>I’M TANJIL, A CONNECTOR and passionate about</p>
                        <p className="ml-6">linking people and ideas to create value.</p>
                        <p>Networking is at the core of my work.</p>
                    </div>
                    <div className="absolute right-55 top-[60%] -translate-y-1/2 w-[25%] text-sm leading-relaxed text-white z-20 text-right">
                        <p>NAVIGATING THE SEAS OF</p>
                        <p>MARITIME EXCELLENCE</p>
                    </div>
                </div>

                {/* White gradient overlay at bottom of section */}
                <div className="absolute bottom-0 left-0 w-full h-[15%] bg-gradient-to-t from-white via-white/95 to-transparent z-30"></div>

                {/* --- MOBILE LAYOUT --- */}
                <div className="md:hidden relative flex flex-col items-center px-6 pt-8">
                    <div className="flex space-x-4 mb-1">
                        <FaFacebookF className="text-white text-xl cursor-pointer hover:opacity-80" />
                        <FaInstagram className="text-white text-xl cursor-pointer hover:opacity-80" />
                        <FaLinkedinIn className="text-white text-xl cursor-pointer hover:opacity-80" />
                        <FaXTwitter className="text-white text-xl cursor-pointer hover:opacity-80" />
                    </div>

                    <h2 className="text-white text-8xl font-extrabold text-center leading-none">
                        TANJIL
                    </h2>
                    <h2 className="text-white text-8xl font-extrabold text-center leading-none -mt-2">
                        AHMED
                    </h2>

                    <div className="relative w-full flex justify-center -mt-6">
                        <Image
                            src="/assets/tanjil_front_1.png"
                            alt="Tanjil"
                            width={350}
                            height={500}
                            className="h-[60vh] object-contain relative z-10"
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* --- MOBILE TEXTS OUTSIDE THE SECTION --- */}
            <div className="md:hidden w-full px-4 mt-6 flex flex-col space-y-4">
                <p className="text-[#003EEE] text-right text-sm font-medium w-full uppercase">
                    NAVIGATING THE SEAS OF <br /> MARITIME EXCELLENCE
                </p>
                <p className="text-[#003EEE] text-left uppercase text-sm font-medium w-full">
                    I’M TANJIL, A CONNECTOR and passionate about linking people and ideas to create value. Networking is at the core of my work.
                </p>
            </div>
        </>
    );
}

export default Front;
