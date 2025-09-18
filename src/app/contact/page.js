"use client";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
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
            <div className="relative w-full text-center pt-16 text-white z-10">
                <p className="text-sm md:text-base opacity-90">Contact Us</p>
                <h1 className="text-[45px] md:text-[120px] uppercase mt-2 font-anton leading-tight">
                    Get In Touch
                </h1>
            </div>

            {/* Contact Container with vertical gradient border */}
            <div className="relative z-10 w-[90%] md:w-[80%] mx-auto mt-16 rounded-xl p-[3px] bg-gradient-to-b from-white to-[#003EEE]">
                {/* Inner White Background */}
                <div className="bg-white rounded-xl flex flex-col md:flex-row overflow-hidden">
                    {/* Left Section */}
                    <div className="w-full md:w-1/2 p-8 md:ml-20 flex flex-col justify-center text-left">
                        <h2 className="text-5xl font-anton text-[#121212] my-10">I AM LISTENING</h2>
                        <p className="text-[#4D4D4D] font-semibold uppercase mb-10">
                            Here’s how to reach me<br /> no carrier pigeons required.
                        </p>

                        <div className="flex items-center gap-4 mb-10">
                            <Phone className="text-[#003EEE] w-6 h-6" />
                            <span className="text-[#003EEE] text-lg">+880 123 456 789</span>
                        </div>

                        <div className="flex items-center gap-4 mb-10">
                            <Mail className="text-[#003EEE] w-6 h-6" />
                            <span className="text-[#003EEE] text-lg">xyz@gmail.com</span>
                        </div>

                        <div className="flex items-center gap-4 mb-6">
                            <MapPin className="text-[#003EEE] w-6 h-6" />
                            <span className="text-[#003EEE] text-lg">Lorem ipsumm askajs apsasa</span>
                        </div>
                    </div>


                    {/* Right Section - Form */}
                    <div className="w-full md:w-1/2 p-8">
                        <form className="flex flex-col gap-6">
                            {/* Full Name & Email */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex flex-col flex-1">
                                    <label className="text-[#121212] mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="bg-transparent border-b-2 border-[#121212] focus:border-[#003EEE] outline-none py-2 text-[#121212] placeholder:text-gray-400"
                                    />
                                </div>
                                <div className="flex flex-col flex-1">
                                    <label className="text-[#121212] mb-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        className="bg-transparent border-b-2 border-[#121212] focus:border-[#003EEE] outline-none py-2 text-[#121212] placeholder:text-gray-400"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex flex-col">
                                <label className="text-[#121212] mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="Your Phone Number"
                                    className="bg-transparent border-b-2 border-[#121212] focus:border-[#003EEE] outline-none py-2 text-[#121212] placeholder:text-gray-400"
                                />
                            </div>

                            {/* Message */}
                            <div className="flex flex-col">
                                <label className="text-[#121212] mb-1">Message</label>
                                <textarea
                                    placeholder="Your Message"
                                    className="bg-transparent border-b-2 border-[#121212] focus:border-[#003EEE] outline-none py-2 text-[#121212] placeholder:text-gray-400 resize-none"
                                    rows={4}
                                ></textarea>
                            </div>

                            {/* Send Message Button */}
                            <div className="w-full flex max-sm:justify-center relative z-20 mt-8">
                                <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                                    <button
                                        type="submit"
                                        className="bg-[#1B56FF] text-white px-6 py-3 rounded-full font-medium h-[80%] ml-1.5"
                                    >
                                        Send Message
                                    </button>
                                    <button className="bg-[#003EEE] px-3 py-3 flex items-center justify-center h-full">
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

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
