"use client";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import { Copy } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Marquee } from "@/components/ui/marquee";


export default function SingleEvent() {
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

            {/* ==== Single Event Content ==== */}
            <div className="relative w-[90%] md:w-[80%] mx-auto py-16 z-10">
                {/* Title */}
                <h1 className="text-3xl uppercase md:text-5xl font-anton text-center text-white mb-8">
                    Event Participation : P&amp;I Correspondents Conference
                </h1>

                {/* Main Image */}
                <div className="w-full h-[300px] md:h-[500px] relative mb-12">
                    <Image
                        src="/assets/event1.png"
                        alt="P&I Conference"
                        fill
                        className="object-cover rounded-2xl shadow-lg"
                    />
                </div>

                {/* Details Section */}
                <div className="flex flex-col-reverse md:flex-row justify-between gap-6 mb-12">
                    {/* Left Info */}
                    <div className="flex items-center gap-4 text-gray-700">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 md:w-10 md:h-10 border border-black rounded-full flex items-center justify-center">
                                <Calendar className="w-4 h-4 md:w-5 md:h-5 text-black" />
                            </div>
                            <span className="text-sm md:text-lg">26th August, 2025</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 md:w-10 md:h-10 border border-black rounded-full flex items-center justify-center">
                                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-black" />
                            </div>
                            <span className="text-sm md:text-lg">Dhaka, Bangladesh</span>
                        </div>
                    </div>

                    {/* Right Info */}
                    <div className="flex space-x-3 md:space-x-4 mb-4 md:mb-0">
                        <div className="w-8 h-8 md:w-10 md:h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-100">
                            <FaFacebookF className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-blue-600" />
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-100">
                            <FaLinkedinIn className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-blue-700" />
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-100">
                            <FaXTwitter className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-red-600" />
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100">
                            <Copy className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-gray-600" />
                        </div>
                    </div>
                </div>



                {/* Description */}
                <div className="text-gray-700 text-sm md:text-base leading-relaxed space-y-4">
                    <p>
                        Tanjil Ahmed Ruhullah recently attended the P&amp;I Correspondents Conference
                        organized by the International Group of P&amp;I Clubs. The conference, held at
                        the International Maritime Organization (IMO), brought together 338 participants
                        from over 50 countries, covering all continents and major ports globally. This
                        prestigious event aimed to exchange knowledge, experience, and views on the current
                        situation and future of the shipping industry, a critical sector for global trade.
                    </p>
                    <p>
                        The conference featured expert panelists from various prestigious organizations,
                        including IG, IG Clubs, the Hong Kong Shipowners Association, Hong Kong Maritime Port
                        Board, as well as scientists, engineers, global investment firms, and lawyers. Discussions
                        covered a wide range of pertinent issues such as the digitalization of the shipping
                        industry, new technologies like blockchain and AI, alternative fuels, and geopolitical
                        issues related to increased sanctions. Additionally, preparedness for any supply chain
                        disruptions caused by potential future black swan events and strategies for attracting
                        and retaining talent in the industry were also key topics.
                    </p>
                    <p>
                        Tanjil Ahmed Ruhullah actively participated in the conference, contributing to discussions
                        on the developments pertaining to the Maritime Anti-Corruption Network. He exchanged ideas
                        on the best practices and strategies adopted locally to tackle maritime corruption, adding
                        valuable insights to the conversations.
                    </p>
                    <p>
                        The event provided a platform for participants to gain new perspectives and ideas,
                        reinforcing the importance of collaboration in addressing the challenges facing the global shipping industry.
                    </p>
                </div>
            </div>


            {/* ==== Event Gallery Section ==== */}
            <div className="w-[90%] md:w-[80%] mx-auto py-16">
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-8" style={{ color: "#003EEE" }}>
                    Event Gallery
                </h2>

                <div className="relative w-full flex flex-col items-center overflow-hidden">
                    <Marquee pauseOnHover className="[--duration:30s] w-full">
                        {["event1.png", "event2.png", "event3.png", "event1.png", "event2.png", "event3.png"].map(
                            (img, idx) => (
                                <div
                                    key={idx}
                                    className="flex-shrink-0 w-[300px] h-[200px] mr-6 rounded-xl shadow-md overflow-hidden"
                                >
                                    <img
                                        src={`/assets/${img}`}
                                        alt={`Event Gallery ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )
                        )}
                    </Marquee>

                    {/* Optional gradient overlays for smooth edges */}
                    {/* <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background"></div> */}
                    {/* <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background"></div> */}
                </div>
            </div>





            {/* ==== Recent Events Section ==== */}
            <div className="w-[90%] md:w-[80%] mx-auto py-16">
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-8" style={{ color: "#003EEE" }}>
                    Recent Events
                </h2>

                {/* Row of 3 images */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="rounded-xl overflow-hidden">
                        <Image
                            src="/assets/conf.png"
                            alt="Recent Event 1"
                            width={400}
                            height={300}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="rounded-xl  overflow-hidden">
                        <Image
                            src="/assets/conf2.png"
                            alt="Recent Event 2"
                            width={400}
                            height={300}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="rounded-xl overflow-hidden">
                        <Image
                            src="/assets/conf3.png"
                            alt="Recent Event 3"
                            width={400}
                            height={300}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Button */}
                <div className="w-full flex justify-center">
                    <button
                        onClick={() => window.location.href = '/event'}
                        className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg cursor-pointer"
                    >
                        {/* Left text capsule */}
                        <div className="bg-[#1B56FF] text-white px-6 py-3 rounded-full font-medium h-[80%] ml-1.5">
                            See All Events
                        </div>

                        {/* Right arrow capsule */}
                        <div className="bg-[#003EEE] px-3 py-3 flex items-center justify-center h-full">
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
                        </div>
                    </button>
                </div>

            </div>









        </div>
    );
}
