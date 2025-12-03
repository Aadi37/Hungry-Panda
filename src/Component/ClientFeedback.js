import { clientFeedbacks } from "../Data/Feedbacks"
import imgleft from "../Images/imageLeft.jpg"
import imgRight from "../Images/imageRight.jpg"
import Prev from "../Images/left-arrow.svg"
import next from "../Images/right-arrow.svg"
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation,Autoplay } from "swiper/modules";

const ClientFeedback = ({ heading, subheading }) => {
    return (
        <div className="container w-4/5 m-auto">
            <div className="row grid grid-cols-1 md:grid-cols-4 gap-5">

                {/* LEFT IMAGE */}
                <div className="ImageFirst col-span-1">
                    <img src={imgleft} alt='imgleft' loading="lazy" className="rounded-[15px]" />
                </div>

                {/* CENTER SLIDER */}
                <div className="Testimonails col-span-2">

                    {/* Heading */}
                    <div className="TileWrapper text-center">
                        <h5 class="subheading text-[20px]">{subheading}</h5>
                        <h4 className="heading my-5">{heading}</h4>
                    </div>

                    {/* Navigation Buttons (OUTSIDE swiper) */}
                    <div className="flex items-center justify-center gap-5 mb-5">
                        <div className="custom-prev cursor-pointer">
                            <img src={Prev} className="w-8" />
                        </div>
                        <div className="custom-next cursor-pointer">
                            <img src={next} className="w-8" />
                        </div>
                    </div>

                    {/* Swiper Slider */}
                    <Swiper
                        spaceBetween={20}
                        loop={true} // 🔥 Infinite slides
                        navigation={{
                            prevEl: ".custom-prev",
                            nextEl: ".custom-next",
                        }}
                        onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = ".custom-prev";
                            swiper.params.navigation.nextEl = ".custom-next";
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        modules={[Navigation, Autoplay]}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 1 },
                            1024: { slidesPerView: 1 },
                        }}

                        modules={[Navigation, Autoplay]}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 1 },
                            1024: { slidesPerView: 1 },
                        }}
                        className="mySwiper"
                    >
                        {clientFeedbacks.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="SliderWrapper py-5">

                                    {/* Feedback Text */}
                                    <div className="hero-4-content">
                                        <h4 className="my-4">⭐⭐⭐⭐⭐</h4>
                                        <p className="text-lg leading-relaxed">{item.feedback}</p>
                                        <h6 className="mt-3 font-semibold">— {item.name}</h6>
                                    </div>


                                </div>
                            </SwiperSlide>
                        ))}


                    </Swiper>
                </div>

                {/* RIGHT IMAGE */}
                <div className="ImageLast col-span-1">
                    <img src={imgRight} alt='imgRight' loading="lazy" className="rounded-[15px]" />
                </div>

            </div>
        </div>
    )
}

export default ClientFeedback;
