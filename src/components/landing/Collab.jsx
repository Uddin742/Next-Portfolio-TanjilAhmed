"use client";
import React from "react";
import Image from "next/image";

function Collabs() {
    return (
        <section className="relative w-full bg-white py-16">
            <div className="max-w-[1200px] mx-auto px-8">
                {/* Background picture container */}
                <div className="relative w-full h-[500px]">
                    <Image
                        src="/assets/collab.png"
                        alt="Background"
                        fill
                        className="object-cover rounded-2xl"
                        priority
                    />

                    {/* Overlay content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                        <h2 className="text-4xl font-bold text-white">BE PART OF THE JOURNEY</h2>
                        <p className="text-white mt-3 text-lg">
                            Get exclusive updates and insights, only shared with my subscribers.
                        </p>

                        {/* New textbox input */}
                        <input
                            type="text"
                            placeholder="Enter your email"
                            className="mt-6 w-full max-w-md bg-transparent text-white placeholder-white focus:outline-none border-b border-white py-2 px-1"
                        />

                        {/* Button */}
                        <div className="mt-6">
                            <div className="flex items-center rounded-full overflow-hidden bg-white ">
                                <button className="bg-[#1B56FF] text-white px-6 py-4 rounded-full border-white border-2 font-medium h-full">
                                    Reach out to me
                                </button>

                            </div>
                        </div>
                    </div>

                    {/* Bottom image inside the container */}
                    <div className="absolute bottom-0 left-0 w-full">
                        <Image
                            src="/assets/collab1.png"
                            alt="Bottom Overlay"
                            width={1200}
                            height={200}
                            className="w-full object-cover rounded-b-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Collabs;
