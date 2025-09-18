import MyTimeline from "../../components/MyTimeline";
import MyTimeline1 from "../../components/timeline2";
import Image from "next/image";

export default function MyStory() {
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
                <p className="text-sm md:text-base opacity-90">My Story</p>
                <h1 className="text-[45px] md:text-[120px] uppercase mt-2 font-anton leading-tight">
                    My Journey So Far
                </h1>
            </div>

            {/* Container with Image + Two-column content */}
            <div className="relative z-10 max-w-6xl mx-auto mt-12 bg-transparent rounded-xl overflow-hidden">
                {/* Top Image */}
                <div className="w-full h-[300px] md:h-[600px] relative rounded-2xl ">
                    <Image
                        src="/assets/storypage.jpg"
                        alt="Top Container"
                        fill
                        className="object-cover rounded-2xl max-sm:rounded-[35px] max-sm:px-4"
                    />
                </div>

                {/* Content below image */}
                <div className="flex flex-col md:flex-row p-6 md:p-8 gap-6 md:gap-8">
                    {/* Left Section */}
                    <div className="md:w-1/5 w-full text-left">
                        <h2 className="text-xl md:text-2xl font-bold">Tanjil Ahmed</h2>
                        <p className="text-gray-600 mt-2 text-sm md:text-base">
                            Maritime Logistician | Entrepreneur
                        </p>
                    </div>

                    {/* Right Section */}
                    <div className="md:w-4/5 w-full text-left md:text-right">
                        <p className="text-[#4D4845] leading-relaxed text-sm md:text-base">
                            The blue ocean has always been a part of my life. Growing up, I
                            sailed across Asia and the South Pacific with my legendary
                            father, Capt. MAK, and from those early days, I found my
                            passion for shipping and global trade. What started as my
                            first role as a Junior Claims Executive has grown into a
                            journey across marine claims management, ship agency,
                            logistics, surveys, and international training in P&I
                            Insurance and Loss Prevention—today leading me to serve as
                            Managing Director of Interport Group.&nbsp;With a law degree
                            from the University of London and now pursuing an Executive
                            MBA in Shipping & Logistics at Copenhagen Business School, I
                            strive to work not only for my company but also for the wider
                            maritime industry through leadership roles in different trade
                            associations. My mission is to support safe, sustainable, and
                            efficient growth for ports and shipping in Bangladesh. Beyond
                            work, I am deeply passionate about connecting with people,
                            sharing experiences, and building meaningful relationships. I
                            believe in giving back to the society. I treasure moments with
                            family and friends, and get daily inspiration from my three
                            energetic sons and endless motivation from my loving wife.
                        </p>
                    </div>
                </div>
            </div>


            {/* Timeline Heading */}
            <div className="relative w-full text-center pt-16 z-10">
                <h1 className="text-[40px] md:text-[60px] uppercase mt-2 font-anton leading-tight text-[#003EEE]">
                    My Journey So Far
                </h1>
                <p className="text-sm md:text-base opacity-90 text-[#333333]">From early beginnings to shaping the future of <br /> Bangladesh’s shipping industry.</p>
            </div>

            {/* Timeline Component */}
            <div className="relative z-10 mt-12 md:mt-16">
                <MyTimeline />
            </div>

        </div>
    );
}
