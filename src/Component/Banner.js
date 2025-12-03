import BannerOne from "../Images/BannerOne.png"
import BannerTwo from "../Images/Banner2.png"
import BannerThree from "../Images/BannerThree.png"
import Prev from "../Images/left-arrow.svg"
import next from "../Images/right-arrow.svg"
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom"
const Banner = () => {
    return (
        <div className="w-full">
            <div className="container container w-4/5 m-auto">
                <div className="row">
                    <Swiper
                                            loop={true} // 🔥 Infinite slides

                        spaceBetween={20}
                        navigation={{
                            prevEl: ".custom-prev",
                            nextEl: ".custom-next",
                        }}
                        onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = ".custom-prev";
                            swiper.params.navigation.nextEl = ".custom-next";
                        }}
                        modules={[Navigation]}
                        breakpoints={{
                            320: { slidesPerView: 1 },   // mobile
                            640: { slidesPerView: 1 },   // small tablets
                            768: { slidesPerView: 1 },   // tablets
                            1024: { slidesPerView: 1 },  // desktop
                        }}
                        className="mySwiper"
                    >
                        <SwiperSlide>
                            <div className="SliderWrapper grid grid-cols-1 md:grid-cols-2 place-content-center items-center gap-10 py-5">
                                <div className="SlideTxt">
                                    <div className="hero-4-content">
                                        <h3 className="sub-title slideinup text-[20px] text-white" >food delivery near me</h3>
                                        <h1 className="hero-title slideinup my-4 text-[30px] text-white" >Healthy Food Ideas for Busy People: Quick & Easy Meal</h1>
                                        <div className="btn-group slideinup">
                                            <Link to='/menu'>
                                                <button className="btn btnCustom">
                                                    <span className="font-bold">Order Now</span>
                                                </button>
                                            </Link>

                                        </div>
                                        <div className="flex items-center gap-5 mt-4 CustomNav">
                                            <div className="custom-prev cursor-pointer">
                                                <img src={Prev} alt="Previous" className="w-8" />
                                            </div>

                                            <div className="custom-next cursor-pointer">
                                                <img src={next} alt="Next" className="w-8" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="slideImage">
                                    <img src={BannerOne} alt="BannerOne" loading="lazy" />
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="SliderWrapper grid grid-cols-1 md:grid-cols-2 place-content-center items-center gap-10 py-5">
                                <div className="SlideTxt">
                                    <div className="hero-4-content">
                                        <h3 className="sub-title slideinup text-[20px] text-white" >cheap food delivery</h3>
                                        <h1 className="hero-title slideinup my-4 text-[30px] text-white" >Top 10 Must-Try Foods in India</h1>
                                        <div className="btn-group slideinup">
                                            <Link to='/menu'>
                                                <button className="btn btnCustom">
                                                    <span className="font-bold">Order Now</span>
                                                </button>
                                            </Link>
                                        </div>
                                        <div className="flex items-center  gap-5 mt-4 CustomNav">
                                            <div className="custom-prev cursor-pointer">
                                                <img src={Prev} alt="Previous" className="w-8" />
                                            </div>


                                            <div className="custom-next cursor-pointer">
                                                <img src={next} alt="Next" className="w-8" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="slideImage">
                                    <img src={BannerThree} alt="BannerThree" loading="lazy" />
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="SliderWrapper grid grid-cols-1 md:grid-cols-2 place-content-center items-center gap-10 py-5">
                                <div className="SlideTxt">
                                    <div className="hero-4-content">
                                        <h3 className="sub-title slideinup text-[20px] text-white" >best budget food delivery</h3>
                                        <h1 className="hero-title slideinup my-4 text-[30px] text-white" >Affordable Food Delivery Options Near You – Save Money & Eat Better</h1>
                                        <div className="btn-group slideinup">
                                            <Link to='/menu'>
                                                <button className="btn btnCustom">
                                                    <span className="font-bold">Order Now</span>
                                                </button>
                                            </Link>
                                        </div>
                                        <div className="flex items-center  gap-5 mt-4 CustomNav">
                                            <div className="custom-prev cursor-pointer">
                                                <img src={Prev} alt="Previous" className="w-8" />
                                            </div>


                                            <div className="custom-next cursor-pointer">
                                                <img src={next} alt="Next" className="w-8" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="slideImage">
                                    <img src={BannerTwo} alt="BannerTwo" loading="lazy" />
                                </div>
                            </div>
                        </SwiperSlide>

                    </Swiper>

                </div>
            </div>
        </div>
    )
}
export default Banner;