import Image from "next/image";

export default function MissionSection() {
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Mobile Layout - Indicator on far left */}
                    <div className="grid grid-cols-12 gap-4 lg:hidden">
                        {/* Mobile Indicator Column */}
                        <div className="col-span-1">
                            <div className="flex flex-col items-center w-full">
                                {/* Circle 1 - Mission */}
                                <div className="w-[20px] h-[20px] rounded-[7px] bg-[#FFFBED] flex-shrink-0"></div>
                                
                                {/* Line to Story */}
                                <div className="w-0.5 h-[540px] bg-[#D9D9D999]"></div>
                                
                                {/* Circle 2 - Story */}
                                <div className="w-[20px] h-[20px] rounded-[5px] bg-[#FFFBED] flex-shrink-0"></div>
                                
                                {/* Line to Vision */}
                                <div className="w-0.5 h-[530px] bg-[#D9D9D999]"></div>
                                
                                {/* Circle 3 - Vision */}
                                <div className="w-[20px] h-[20px] rounded-[5px] bg-[#FFFBED] flex-shrink-0"></div>
                                
                                {/* Final line */}
                                <div className="w-0.5 h-[220px] bg-[#D9D9D999]"></div>
                            </div>
                        </div>

                        {/* Mobile Content Column */}
                        <div className='col-span-11 space-y-12'>
                          <div className="space-y-4">
                             <h2 className="text-2xl font-black text-[#142035] mb-2">
                               Our Mission
                             </h2>
                             <p className="text-[#42484D] font-normal text-[14px] leading-relaxed mb-3">
                              Quis enim suspendisse pretium dapibus cursus posuere sit tellus. Dui quam venenatis fermentum tincidunt et lacus viverra ut blandit. Ac faucibus leo et ac risus viverra pharetra vitae nulla. Aenean pellentesque malesuada dictum consectetur facilisi accumsan ut libero felis. A lectus habitant erat duis sed eros. Ut id arcu id hac malesuada tortor nisl condimentum euismod. Aliquam cras amet hendrerit sed.
                             </p>
                             <Image 
                               src={'/landing/mission1-mobile.svg'}
                               alt="Gold bars and silver coins representing our mission"
                               width={322}
                               height={230}
                               className="w-full h-auto rounded-[20px]"
                             />
                          </div>

                          {/* Vision - Text First, then Image */}
                          <div className="space-y-4">
                             <h2 className="text-2xl font-black text-[#142035] mb-2">
                                Our Vision
                             </h2>
                             <p className="text-[#42484D] font-normal text-[14px] leading-relaxed mb-3">
                              Quis enim suspendisse pretium dapibus cursus posuere sit tellus. Dui quam venenatis fermentum tincidunt et lacus viverra ut blandit. Ac faucibus leo et ac risus viverra pharetra vitae nulla. Aenean pellentesque malesuada dictum consectetur facilisi accumsan ut libero felis. A lectus habitant erat duis sed eros. Ut id arcu id hac malesuada tortor nisl condimentum euismod. Aliquam cras amet hendrerit sed.
                             </p>
                             <Image 
                               src={'/landing/mission1-mobile.svg'}
                               alt="Gold bars and silver coins representing our vision"
                               width={322}
                               height={230}
                               className="w-full h-auto rounded-[20px]"
                             />
                          </div>

                          {/* Story - Text first, then Image */}
                          <div className="space-y-4">
                           <h2 className="text-2xl font-black text-[#142035] mb-2">
                            Our Story 
                           </h2>
                           <p className="text-[#42484D] [font-normal text-[14px] leading-relaxed mb-3">
                            Quis enim suspendisse pretium dapibus cursus posuere sit tellus. Dui quam venenatis fermentum tincidunt et lacus viverra ut blandit. Ac faucibus leo et ac risus viverra pharetra vitae nulla. Aenean pellentesque malesuada dictum consectetur facilisi accumsan ut libero felis. A lectus habitant erat duis sed eros. Ut id arcu id hac malesuada tortor nisl condimentum euismod. Aliquam cras amet hendrerit sed.
                           </p>
                           <Image 
                             src={'/landing/mission1-mobile.svg'}
                             alt="Gold bars and silver coins representing our story"
                             width={322}
                             height={230}
                             className="w-full h-auto rounded-[20px]"
                           />
                          </div>
                        </div>
                    </div>

                    {/* Desktop Layout - Indicator in middle */}
                    <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12">
                        {/* Left Content Column */}
                        <div className="lg:col-span-5 space-y-24">
                            {/* Mission Image */}
                            <div>
                                <Image 
                                    src={'/landing/mission1.svg'}
                                    alt="Gold bars and silver coins representing our mission"
                                    width={496}
                                    height={348}
                                    className=" rounded-[20px]"
                                />
                            </div>

                            {/* Story Text */}
                            <div>
                                <h2 className="text-3xl lg:text-4xl font-black text-[#142035] mb-4">
                                    Our Story
                                </h2>
                                <p className="text-[#42484D] font-normal text-base leading-relaxed mb-4">
                                    Duis enim suspendisse pretium ridiculus praesent et tellus. Dui quam semortab fermentum tincidunt et lacus meena ut blandit. At hendrerit leo ut ex risus veserit proin duis nisi. Risus ultrices metus pattersque malesuada dittum consecteatur facilisi accumsan ut libero felis. A lectus habibant eust ulna sed amet. Ut id arcu sit amet malesuada tortor sum consequat turna suspendisse et suscipit. Aliquet cras priet tempore sem.
                                </p>
                                <p className="text-[#42484D] font-normal text-base leading-relaxed">
                                    Gravida nietus integer urna velit accumsan. Gravida ut amet fringilla condimentum egestas arcu placerat molestuelis. Turpis queen netem nisl nisl. Dictue ristiique suspendit in condimentum amet justo tortor. Amet sapien lectus vel sit arcu consectetuer.
                                </p>
                            </div>

                            {/* Vision Image */}
                            <div>
                                <Image 
                                    src={'/landing/mission1.svg'}
                                    alt="Gold bars and silver coins representing our vision"
                                    width={496}
                                    height={348}
                                    className="rounded-[20px]"
                                />
                            </div>
                        </div>

                        {/* Middle Indicator Column */}
                        <div className="lg:col-span-1 flex justify-center">
                            <div className="flex flex-col items-center w-full">
                                {/* Circle 1 - Mission */}
                                <div className="w-[24px] h-[24px] rounded-[7px] bg-[#FFFBED] flex-shrink-0"></div>
                        
                                {/* Line to Story */}
                                <div className="w-0.5 h-[400px] bg-[#D9D9D999]"></div>
                                
                                {/* Circle 2 - Story */}
                                <div className="w-[24px] h-[24px] rounded-[7px] bg-[#FFFBED] flex-shrink-0"></div>
                                
                                {/* Line to Vision */}
                                <div className="w-0.5 h-[450px] bg-[#D9D9D999]"></div>
                                
                                {/* Circle 3 - Vision */}
                                <div className="w-[24px] h-[24px] rounded-[7px] bg-[#FFFBED]"></div>
                                
                                {/* Final line */}
                                <div className="w-0.5 h-[250px] bg-[#D9D9D999]"></div>
                            </div>
                        </div>

                        {/* Right Content Column */}
                        <div className="lg:col-span-6 space-y-24">
                            {/* Mission Text */}
                            <div>
                                <h2 className="text-3xl lg:text-4xl font-black text-[#142035] mb-4">
                                    Our Mission
                                </h2>
                                <p className="text-[#42484D] font-normal text-base leading-relaxed mb-4">
                                    Duis enim suspendisse pretium ridiculus praesent et tellus. Dui quam semortab fermentum tincidunt et lacus meena ut blandit. At hendrerit leo ut ex risus veserit proin duis nisi. Risus ultrices metus pattersque malesuada dittum consecteatur facilisi accumsan ut libero felis. A lectus habibant eust ulna sed amet. Ut id arcu sit amet malesuada tortor sum consequat turna suspendisse et suscipit. Aliquet cras priet tempore sem.
                                </p>
                                <p className="text-[#42484D] font-normal text-base leading-relaxed">
                                    Gravida nietus integer urna velit accumsan. Gravida ut amet fringilla condimentum egestas arcu placerat molestuelis. Turpis queen netem nisl nisl. Dictue ristiique suspendit in condimentum amet justo tortor. Amet sapien lectus vel sit arcu consectetuer.
                                </p>
                            </div>

                            {/* Story Image */}
                            <div>
                                <Image 
                                    src={'/landing/mission1.svg'}
                                    alt="Gold bars and silver coins representing our story"
                                    width={496}
                                    height={348}
                                    className="rounded-[20px]"
                                />
                            </div>

                            {/* Vision Text */}
                            <div>
                                <h2 className="text-3xl lg:text-4xl font-black text-[#142035] mb-4">
                                    Our Vision
                                </h2>
                                <p className="text-[#42484D] font-normal text-base leading-relaxed mb-4">
                                    Duis enim suspendisse pretium ridiculus praesent et tellus. Dui quam semortab fermentum tincidunt et lacus meena ut blandit. At hendrerit leo ut ex risus veserit proin duis nisi. Risus ultrices metus pattersque malesuada dittum consecteatur facilisi accumsan ut libero felis. A lectus habibant eust ulna sed amet. Ut id arcu sit amet malesuada tortor sum consequat turna suspendisse et suscipit. Aliquet cras priet tempore sem.
                                </p>
                                <p className="text-[#42484D] font-normal text-base leading-relaxed">
                                    Gravida nietus integer urna velit accumsan. Gravida ut amet fringilla condimentum egestas arcu placerat molestuelis. Turpis queen netem nisl nisl. Dictue ristiique suspendit in condimentum amet justo tortor. Amet sapien lectus vel sit arcu consectetuer.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}