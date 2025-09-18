
"use client";
import React from "react";
import Image from "next/image";

function Timeline() {
    const timelineItems = [
        {
            src: "/assets/timelineimg1.png",
            date: "2014",
            title: "Founded Next Generation, CILT Bangladesh",
            text: "Tanjil established the Next Generation (previously Young Professionals Forum) of CILT Bangladesh, creating a platform for young professionals to network, collaborate, and grow within the logistics and transport sector. His vision was to empower emerging leaders and give them a stronger voice in the industry.",
        },
        {
            src: "/assets/timelineimg2.png",
            date: "2017",
            title: "Runner-up, CILT International Young Achiever of the Year (Macao)",
            text: "Representing Bangladesh on a global stage, Tanjil’s leadership and contributions to the maritime and logistics sector earned him the Runner-up award at the prestigious CILT International Convention in Macao. This recognition highlighted his role in inspiring the next generation of professionals.",
        },
        {
            src: "/assets/timelineimg3.png",
            date: "2018",
            title: "Became CMILT, introduced CILT International Diploma programs in Bangladesh",
            text: "Awarded the Chartered Member status of CILT (CMILT), Tanjil became one of the youngest professionals in Bangladesh to achieve this honor. That same year, he championed the launch of CILT International Diploma and Advanced Diploma programs, opening new opportunities for capacity building in the country.",
        },
        {
            src: "/assets/timelineimg4.png",
            date: "2019",
            title: "Featured in CILT Centenary Success Stories",
            text: "Tanjil’s outstanding efforts and achievements were recognized globally when he was featured in the CILT International Centenary Success Stories. This acknowledgment cemented his position as one of the rising leaders making a significant impact in logistics and transport worldwide.",
        },
        {
            src: "/assets/timelineimg5.png",
            date: "2020",
            title: "Appointed Managing Director, Interport Group",
            text: "Tanjil took on the leadership role at Interport Group, guiding the company’s operations in marine claims, surveys, port agency, and logistics solutions. His appointment as Managing Director marked the continuation of a strong family legacy while steering the company toward innovation and sustainable growth.",
        },

    ];

    const itemHeight = 300; // height of each timeline image
    const verticalSpacing = 150; // fixed vertical spacing between items
    const extraSpace = 80; // extra space above first and below last item

    // Calculate container height dynamically
    const containerHeight =
        timelineItems.length * itemHeight +
        (timelineItems.length - 1) * verticalSpacing +
        extraSpace * 2; // add extra space top & bottom

    return (
        <div className="w-full flex justify-center py-16 relative">
            {/* Desktop container */}
            <div
                className="relative 3xl:w-[540px] 2xl:w-[400px] xl:w-[360px] hidden md:block"
                style={{ height: `${containerHeight}px` }}
            >
                <Image
                    src="/assets/timelinewave.png"
                    alt="Timeline background"
                    fill
                    className="object-fill"
                />

                <div className="relative w-full h-full my-10 mb-5">
                    {timelineItems.map((item, index) => {
                        const isRight = index % 2 === 0;
                        const topPosition = extraSpace + index * (itemHeight + verticalSpacing);

                        // Card container width: enough to hold text + date + image horizontally
                        const cardWidth = 3 * 360; // arbitrary large width to fit all elements; adjusts automatically

                        return (
                            <div
                                key={index}
                                className={`
                                  absolute overflow-visible
                                  2xl:w-[1080px] xl:w-[1180px] 3xl:w-[1780px]
                                  flex items-center
                                  ${isRight ? "xl:-translate-x-45 2xl:-translate-x-12 3xl:-translate-x-92" : "xl:translate-x-45 2xl:translate-x-12 3xl:translate-x-92"}
                                `}
                                style={{
                                    top: `${topPosition}px`,
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    height: `${itemHeight}px`,
                                    // width: `${cardWidth}px`,
                                    display: "flex",
                                    flexDirection: isRight ? "row-reverse" : "row",
                                    alignItems: "center",
                                    position: "absolute",
                                }}
                            >
                                {/* Image */}
                                <div className="relative xl:w-[450px] xl:h-[300px]  2xl:w-[550px] 2xl:h-[350px]  3xl:w-[650px] 3xl:h-[400px] flex-shrink-0">
                                    <Image
                                        src={item.src}
                                        alt={`Timeline step ${index + 1}`}

                                        fill
                                        className="object-cover rounded-xl shadow-lg"

                                    />
                                </div>

                                {/* Date */}
                                <span
                                    className="text-white  font-anton text-[80px] transform -rotate-90"
                                    style={{
                                        margin: "0 0.5rem",
                                        alignSelf: "center",
                                    }}
                                >
                                    {item.date}
                                </span>

                                {/* Text */}
                                <div
                                    className="w-[400px] 3xl:w-[550px]"
                                    style={{
                                        textAlign: isRight ? "right" : "left",
                                    }}
                                >
                                    <h3 className="text-2xl 3xl:text-5xl font-anton text-[#003EEE] mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-base 3xl:text-xl text-[#4D4845]">{item.text}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Mobile container (unchanged) */}
            <div className="block md:hidden w-full relative mx-3 px-4 sm:px-6">
                <Image
                    src="/assets/timelinewave.png"
                    alt="Timeline background mobile"
                    fill
                    className="object-cover -z-10"
                />

                <div className="relative z-10 flex flex-col mt-10 items-center">
                    {timelineItems.map((item, index) => (
                        <div key={index} className="flex flex-col items-center w-full max-w-md mb-12">
                            {/* Date */}
                            <span className="text-white font-anton text-3xl mb-3">
                                {item.date}
                            </span>

                            {/* Image */}
                            <div className="relative w-full h-64 mb-3">
                                <Image
                                    src={item.src}
                                    alt={`Timeline step ${index + 1}`}
                                    fill
                                    className="object-cover rounded-xl shadow-lg"
                                />
                            </div>

                            {/* Title + Text */}
                            <div className="text-left px-2">
                                <h3 className="text-xl font-anton text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-white">{item.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Timeline;
