"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa"; // arrowhead without tail

function Footer() {
    const navLinks = [
        { label: "My Story", href: "/mystory" },
        { label: "Blog", href: "/blog" },
        { label: "Events", href: "/event" },
        { label: "Contact", href: "/contact" },
    ];

    return (
        <footer className="relative w-full">
            {/* Desktop background with gradient */}
            <div
                className="hidden md:block absolute inset-0 w-full h-full bg-cover bg-center"
                style={{
                    backgroundImage: `linear-gradient(to bottom, white 0%, white 10%, #6089FF 25%, #003EEE 100%), url(/assets/footerbg.png)`,
                    backgroundBlendMode: "overlay",
                }}
            ></div>

            {/* Mobile background (full image, not cropped) */}
            <div className="md:hidden relative w-full">
                <Image
                    src="/assets/mobilefooter.png"
                    alt="Mobile Footer"
                    width={1920}
                    height={1080}
                    className="w-full h-auto object-contain"
                    priority
                />
            </div>

            {/* Content */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between max-w-7xl mx-auto px-8 py-16 md:relative md:pt-35 text-white md:flex-row md:justify-between items-center md:items-start text-center md:text-left">
                {/* Left Side */}
                <div className="max-w-lg flex flex-col items-center md:items-start">
                    <h2
                        className="text-[80px] font-anton leading-tight max-sm:pt-25"
                        style={{ transform: "scaleY(1.2)" }}
                    >
                        <span className="block">TANJIL</span>
                        <span className="block">AHMED</span>
                    </h2>
                    <p className="mt-4 text-base leading-relaxed">
                        An entrepreneur and connector navigating the world of marine logistics to build lasting opportunities.
                    </p>

                    {/* Social Icons (desktop) */}
                    <div className="hidden md:flex gap-4 mt-6 text-white text-xl">
                        <FaFacebookF className="cursor-pointer hover:text-gray-200" />
                        <FaInstagram className="cursor-pointer hover:text-gray-200" />
                        <FaLinkedinIn className="cursor-pointer hover:text-gray-200" />
                        <FaXTwitter className="cursor-pointer hover:text-gray-200" />
                    </div>
                </div>

                {/* Right Side */}
                <div className="mt-10 md:mt-0 flex flex-col items-center md:items-start w-full md:w-auto">
                    <ul className="space-y-3 text-[25px] font-anton uppercase">
                        {navLinks.map((item, index) => (
                            <li key={index}>
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-3 hover:text-gray-200 cursor-pointer md:justify-start"
                                >
                                    <span className="w-7 h-7 flex items-center justify-center rounded-full bg-[#003EEE]">
                                        <FaAngleRight className="text-white text-base" />
                                    </span>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Social icons on mobile (below list) */}
                    <div className="flex md:hidden gap-4 mt-6 text-white text-xl justify-center">
                        <FaFacebookF className="cursor-pointer hover:text-gray-200" />
                        <FaInstagram className="cursor-pointer hover:text-gray-200" />
                        <FaLinkedinIn className="cursor-pointer hover:text-gray-200" />
                        <FaXTwitter className="cursor-pointer hover:text-gray-200" />
                    </div>

                    {/* Copyright + Made with ❤️ */}
                    <div className="mt-8 text-sm text-gray-200 space-y-1">
                        <p className="uppercase">Copyright © 2025 Tanjil Hasan.</p>
                        <p className="uppercase">All Rights Reserved.</p>
                        <p className="mt-10">
                            Made with <span className="text-white">♥</span> by{" "}
                            <span className="font-anton uppercase">Antopolis</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
