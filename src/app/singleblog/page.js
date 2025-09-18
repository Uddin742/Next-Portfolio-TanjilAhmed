"use client";
import Image from "next/image";
import { Copy } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";


export default function SingleBlog() {
    return (
        <div className="relative w-full min-h-screen pb-16">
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

            {/* Overlay Title */}
            <div className="relative w-full px-6 md:px-24 pt-16 text-white z-10">
                <h1 className="text-[40px] md:text-[60px] font-anton leading-tight text-center md:text-left">
                    MY thoughts on the blue economy of bangladesh <br /> (shipowner’s perspective)
                </h1>
            </div>

            {/* Blog Container */}
            <div className="relative z-10 max-w-[90%] mx-auto mt-12 bg-white rounded-xl overflow-hidden ">
                {/* Top Image */}
                <div className="w-full relative h-[300px] md:h-[500px]">
                    <Image
                        src="/assets/blogtop.png"
                        alt="Blog Cover"
                        fill
                        className="object-cover rounded-xl"
                    />
                </div>

                {/* Author + Socials */}
                <div className="flex flex-col md:flex-row  justify-between p-6 border-b border-gray-200">
                    {/* Left: Author */}
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 relative">
                            <Image
                                src="/assets/blogprofile.png"
                                alt="Author"
                                fill
                                className="rounded-full object-cover"
                            />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">Tanjil Ahmed</p>
                            <p className="text-gray-500 text-sm">Apr 15, 2020</p>
                        </div>
                    </div>

                    {/* Right: Social Icons */}
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <div className="w-10 h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-100">
                            <FaFacebookF className="w-5 h-5 text-black hover:text-blue-600" />
                        </div>
                        <div className="w-10 h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-100">
                            <FaLinkedinIn className="w-5 h-5 text-black hover:text-blue-700" />
                        </div>
                        <div className="w-10 h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-100">
                            <FaXTwitter className="w-5 h-5 text-black hover:text-red-600" />
                        </div>
                        <div className="w-10 h-10 border border-black rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100">
                            <Copy className="w-5 h-5 text-black hover:text-gray-600" />
                        </div>
                    </div>

                </div>

                {/* Article Content */}
                <div className="p-6 md:p-8 space-y-6 text-gray-700 text-sm md:text-base leading-relaxed">
                    <p>
                        The blue economy, as defined by the World Bank, is the sustainable use of marine resources for economic growth, jobs, and improved livelihoods while preserving ocean ecosystems. It includes fisheries, minerals, shipping, biotechnology, renewable energy, tourism, governance, and marine education. Globally, it provides 30% of oil and gas, 90% of goods trade, contributes US$2.5 trillion to the economy, employs 60 million in fisheries and aquaculture, and supplies rare earth metals.
                    </p>

                    <p className="font-bold">Shipping and Ports in Bangladesh</p>

                    <p>
                        Shipping and port facilities are the backbone of Bangladesh’s blue economy. By 2030, the country’s projected freight value is around US$435 billion. Expanding port capacity and developing deep-sea ports with modern equipment can significantly boost revenue from port duties.
                    </p>

                    <p>
                        However, challenges remain, including port inefficiency, poor maritime governance, and outdated legislation. Chittagong Port, handling most of the country’s maritime trade, ranks low in container efficiency due to slow turnaround times. Upgrades now allow larger vessels (10m draught, 200m length) to dock directly at jetties, reducing unloading costs and turnaround time. Projects like Bay Terminal (2026) and Matarbari Deep Seaport will further increase capacity, supporting ships carrying up to 6,000 TEUs. The Patenga Container Terminal (PCT), nearing completion, will berth three large ships simultaneously and handle 445,000 TEUs annually.
                    </p>

                    <p>
                        Despite infrastructure improvements, maritime governance issues persist. Ships are often detained for damages or disputes, with authorities rejecting Letters of Undertaking (LOUs) from P&I Clubs, forcing costly bank guarantees and delays. Accepting club LOUs would streamline operations, reduce costs, and ensure smoother ship turnaround.
                    </p>

                    <p>
                        Bangladesh’s shipping fleet currently owns 97 ships, supporting only 8% of national trade. Expanding local fleet capacity could save around US$9 billion annually in freight, create jobs, and boost local entrepreneurship. Current regulations, such as the three-year resale restriction and financing difficulties, discourage investment and lead many shipowners to register abroad, reducing foreign remittance.
                    </p>
                </div>
            </div>

            {/* ==== Recent Blogs Section ==== */}
            <section className="relative z-10 max-w-[90%] mx-auto mt-20">
                <h2 className="text-3xl font-anton md:text-6xl  text-blue-700 mb-8 text-center ">
                    Recent Blogs
                </h2>

                {/* Row of Blogs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((blog) => (
                        <div
                            key={blog}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
                        >
                            <div className="relative h-">
                                <Image
                                    src={`/assets/blog${blog}.png`}
                                    alt={`Blog ${blog}`}
                                    width={400}
                                    height={250}
                                    className="w-full object-cover"
                                />
                            </div>

                        </div>
                    ))}
                </div>

                {/* See All Blogs Button */}
                <div className="w-full flex justify-center relative z-20 mt-10">
                    <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                        <Link href="/blog" className="bg-[#1B56FF] text-white px-4 py-2 rounded-full font-medium h-[80%] ml-1.5 flex items-center">
                            See All Blogs
                        </Link>
                        <Link href="/blog" className="bg-[#003EEE] px-2 py-2 flex items-center justify-center h-full">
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
                        </Link>
                    </div>
                </div>

            </section>
        </div>
    );
}
