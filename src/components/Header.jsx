"use client";
import React, { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaXTwitter,
    FaHeart,
} from "react-icons/fa6";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activePage, setActivePage] = useState("HOME");

    const menuItems = [
        { name: "HOME", path: "/" },
        { name: "MY STORY", path: "/mystory" },
        { name: "BLOG", path: "/blog" },
        { name: "EVENT", path: "/event" },
        { name: "CONTACT", path: "/contact" },
    ];

    return (
        <header className="bg-[#003EEE] text-white font-sans relative z-50">
            <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
                {/* Left Side */}
                <div className="text-lg font-semibold flex items-center">
                    TANJIL AHMED
                </div>

                {/* Middle Nav (Desktop Only) */}
                <ul className="hidden md:flex space-x-8 text-base font-medium">
                    {menuItems
                        .filter((item) => item.name !== "CONTACT") // hide contact here (only in Get in touch button)
                        .map((item) => (
                            <li key={item.name}>
                                <Link
                                    href={item.path}
                                    className="cursor-pointer hover:underline"
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                </ul>

                {/* Right Side (Desktop) */}
                <Link
                    href="/contact"
                    className="hidden md:flex items-center space-x-3 cursor-pointer"
                >
                    <span className="text-base font-medium">GET IN TOUCH</span>
                    <div className="w-8 h-8 flex items-center justify-center rounded-full border border-white">
                        <ArrowUpRight size={18} />
                    </div>
                </Link>

                {/* Hamburger Menu (Mobile) */}
                <div
                    className="md:hidden flex items-center cursor-pointer"
                    onClick={() => setMenuOpen(true)}
                >
                    <div className="space-y-1">
                        <span className="block w-6 h-0.5 bg-white"></span>
                        <span className="block w-6 h-0.5 bg-white"></span>
                        <span className="block w-6 h-0.5 bg-white"></span>
                    </div>
                </div>
            </nav>

            {/* Mobile Fullscreen Menu */}
            <div
                className={`fixed top-0 right-0 w-full h-full transform transition-transform duration-500 ease-in-out z-40 ${menuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Backgrounds */}
                <div className="absolute inset-0 z-0">
                    {/* Gradient base */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#6089FF] to-[#003EEE]"></div>

                    {/* Top background with fade */}
                    <div className="absolute top-0 left-0 w-full h-1/2 overflow-hidden">
                        <Image
                            src="/assets/waves2_1.jpg"
                            alt="Top Waves"
                            fill
                            className="object-cover"
                            style={{
                                maskImage:
                                    "linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))",
                                WebkitMaskImage:
                                    "linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0))",
                            }}
                        />
                    </div>

                    {/* Bottom background */}
                    <div className="absolute bottom-0 left-0 w-full h-1/3">
                        <Image
                            src="/assets/footerbg2.png"
                            alt="Footer Background"
                            fill
                            className="object-cover opacity-70"
                        />
                    </div>
                </div>

                {/* Close Button */}
                <button
                    className="absolute top-6 right-6 w-6 h-6 flex items-center justify-center z-50"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                >
                    <span className="block w-6 h-0.5 bg-white rotate-45 absolute"></span>
                    <span className="block w-6 h-0.5 bg-white -rotate-45 absolute"></span>
                </button>

                {/* Menu Items */}
                <div className="relative h-full flex flex-col justify-between z-20 px-6 pb-8">
                    {/* Centered Nav */}
                    <ul className="flex flex-col justify-center items-center flex-grow space-y-8 text-2xl font-semibold">
                        {menuItems.map((item) => {
                            const isActive = activePage === item.name;
                            return (
                                <li key={item.name} className="w-64">
                                    <Link
                                        href={item.path}
                                        className={`flex items-center w-full px-6 py-4 rounded-lg cursor-pointer transition-colors duration-300 ${isActive ? "bg-[#1B56FF]" : ""
                                            }`}
                                        onClick={() => {
                                            setActivePage(item.name);
                                            setMenuOpen(false);
                                        }}
                                    >
                                        <div
                                            className={`w-8 h-8 flex items-center justify-center rounded-full mr-4 ${isActive
                                                ? "bg-white text-[#003EEE]"
                                                : "bg-[#003EEE] text-white border border-white"
                                                }`}
                                        >
                                            <ChevronRight size={18} />
                                        </div>
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Bottom Section */}
                    <div className="w-full">
                        {/* Social Icons - CENTERED */}
                        <div className="flex space-x-4 justify-center mb-4">
                            <FaFacebookF className="text-white text-lg cursor-pointer hover:opacity-80" />
                            <FaInstagram className="text-white text-lg cursor-pointer hover:opacity-80" />
                            <FaLinkedinIn className="text-white text-lg cursor-pointer hover:opacity-80" />
                            <FaXTwitter className="text-white text-lg cursor-pointer hover:opacity-80" />
                        </div>

                        {/* Divider */}
                        <div className="w-full border-t border-white opacity-50 mb-4"></div>

                        {/* Footer Text */}
                        <p className="text-center text-sm text-white flex items-center justify-center space-x-2">
                            <span>Made with</span>
                            <FaHeart className="text-red-500" />
                            <span>by ANTOPOLIS</span>
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
