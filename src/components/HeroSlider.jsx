import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function HeroSlider() {
  const slides = [
    {
      img: "https://images.unsplash.com/photo-1581093458791-9d09e6c3d4c3",
      title: "Precision Engineering",
    },
    {
      img: "https://images.unsplash.com/photo-1581091215367-59ab6b5a1c68",
      title: "Advanced Manufacturing",
    },
  ];

  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000 }}
      loop={true}
    >
      {slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className="relative h-[90vh]">

            <img
              src={slide.img}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/60 flex items-center px-10">
              <h1 className="text-white text-5xl font-bold">
                {slide.title}
              </h1>
            </div>

          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}