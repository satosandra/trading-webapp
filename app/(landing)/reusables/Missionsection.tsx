import Image from "next/image";

export default function MissionSection() {
    const missions = [
        "Expert crypto advice to help you make an informed decision.",
        "Assisting customers who have been let down by other trading platforms.",
        "Giving our employees a rewarding job with opportunities for advancement.",
        "Providing solutions even if you've been told there are no reliable trading platforms.",
        "We are working hard to gain your trust so that we can be your trading platform for life.",
        "With our monthly newsletter, we provide free information and resources on when to buy and sell cryptocurrencies and/or digital assets.",
        "Keeping it simple so you can get cash for coins or coins for cash quickly.",
        "To operate in an ethical manner for the benefit of society while providing you with an unbeatable market price.",
        "Promoting ethical behavior and healthy competition in Nigeria's crypto industry.",
    ];

    const visions = [
        "To be recognized as the leading cryptocurrency and digital asset trading platform in Nigeria.",
        "Innovating constantly to set a new standard for the rest of our industry.",
        "A world-class trading platform staffed by the industry's most knowledgeable digital asset specialists.",
        "Operating entirely online via our desktop, mobile and app and utilizing technology to provide a quick and easy solution.",
    ];

    const stories = [
        "Excellence",
        "Integrity",
        "Fast Payment",
        "Customer Experience",
    ];

    const sections = [
        { title: "Our Mission", items: missions, image: "/landing/mission1.svg", imageMobile: "/landing/mission1-mobile.svg" },
        { title: "Our Vision",  items: visions,  image: "/landing/mission1.svg", imageMobile: "/landing/mission1-mobile.svg" },
        { title: "Our Story",   items: stories,  image: "/landing/mission1.svg", imageMobile: "/landing/mission1-mobile.svg" },
    ];

    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-7xl mx-auto">

                    {/* ── MOBILE LAYOUT ── */}
                    <div className="lg:hidden space-y-0">
                        {sections.map((sec, idx) => (
                            <div key={idx} className="relative flex gap-4">
                                <div className="flex flex-col items-center w-5 flex-shrink-0">
                                    <div className="w-[18px] h-[18px] rounded-[5px] bg-[#FFFBED] dark:bg-white/10 border border-[#FFB114]/40 dark:border-white/20 flex-shrink-0 mt-1" />
                                    {idx < sections.length - 1 && (
                                        <div className="w-0.5 flex-1 bg-[#D9D9D999] dark:bg-white/20 mt-1" />
                                    )}
                                </div>
                                <div className="flex-1 pb-12">
                                    <h2 className="text-2xl font-black text-[#142035] dark:text-white mb-4">
                                        {sec.title}
                                    </h2>
                                    <ul className="space-y-2 mb-6">
                                        {sec.items.map((item, i) => (
                                            <li key={i} className="flex gap-2 text-[#42484D] dark:text-white/70 font-normal text-[14px] leading-relaxed">
                                                <span className="text-[#FFB114] mt-1 flex-shrink-0">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Image
                                        src={sec.imageMobile}
                                        alt={sec.title}
                                        width={322}
                                        height={230}
                                        className="w-full h-auto rounded-[20px]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── DESKTOP LAYOUT ──
                        Key insight: py-16 is on the CONTENT columns, NOT on the row.
                        The timeline column has NO vertical padding so its line runs
                        from the very top to the very bottom of each row — rows stack
                        flush, so adjacent lines connect with zero gap.
                        The dot is offset by pt-16 to align with the content top.
                    -->*/}
                    <div className="hidden lg:block">
                        {sections.map((sec, idx) => {
                            const isEven = idx % 2 === 0;
                            const isFirst = idx === 0;
                            const isLast = idx === sections.length - 1;

                            return (
                                <div key={idx} className="grid grid-cols-12 gap-8">

                                    {/* LEFT COLUMN — padding here, not on row */}
                                    <div className="col-span-5 py-16 flex flex-col justify-start">
                                        {isEven ? (
                                            <Image
                                                src={sec.image}
                                                alt={sec.title}
                                                width={496}
                                                height={348}
                                                className="rounded-[20px] w-full h-auto object-cover"
                                            />
                                        ) : (
                                            <div>
                                                <h2 className="text-3xl lg:text-4xl font-black text-[#142035] dark:text-white mb-6">
                                                    {sec.title}
                                                </h2>
                                                <ul className="space-y-3">
                                                    {sec.items.map((item, i) => (
                                                        <li key={i} className="flex gap-2 text-[#42484D] dark:text-white/70 font-normal text-base leading-relaxed">
                                                            <span className="text-[#FFB114] mt-1 flex-shrink-0">•</span>
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>

                                    {/* MIDDLE TIMELINE COLUMN
                                        - NO padding — runs full row height
                                        - Line is absolute top:0 bottom:0 so it fills the entire row
                                        - Last row: line stops at dot center (bottom: calc(100% - 16px))
                                        - Dot has pt-16 to align with content top
                                    -->*/}
                                    <div className="col-span-1 relative flex justify-center">
                                        {/* Vertical line — full height on all rows except stops at dot on last */}
                                        <div
                                            className="absolute w-0.5 bg-[#D9D9D999] dark:bg-white/20 left-1/2 -translate-x-1/2"
                                            style={{
                                                top: isFirst ? "76px" : 0,
                                                bottom: isLast ? "calc(100% - 76px)" : 0,
                                            }}
                                        />
                                        {/* Dot — pt-16 pushes it to align with content */}
                                        <div className="pt-16 relative z-10">
                                            <div className="w-[24px] h-[24px] rounded-[7px] bg-[#FFFBED] dark:bg-white/10 border border-[#FFB114]/40 dark:border-white/20" />
                                        </div>
                                    </div>

                                    {/* RIGHT COLUMN — padding here, not on row */}
                                    <div className="col-span-6 py-16 flex flex-col justify-start">
                                        {isEven ? (
                                            <div>
                                                <h2 className="text-3xl lg:text-4xl font-black text-[#142035] dark:text-white mb-6">
                                                    {sec.title}
                                                </h2>
                                                <ul className="space-y-3">
                                                    {sec.items.map((item, i) => (
                                                        <li key={i} className="flex gap-2 text-[#42484D] dark:text-white/70 font-normal text-base leading-relaxed">
                                                            <span className="text-[#FFB114] mt-1 flex-shrink-0">•</span>
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ) : (
                                            <Image
                                                src={sec.image}
                                                alt={sec.title}
                                                width={496}
                                                height={348}
                                                className="rounded-[20px] w-full h-auto object-cover"
                                            />
                                        )}
                                    </div>

                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}