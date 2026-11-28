import React, { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination, Autoplay } from 'swiper/modules'
import './Hero.css'
import Slide1 from '../../assets/slide1.jpg'
import Slide2 from '../../assets/slide2.jpg'
import Slide3 from '../../assets/slide3.jpg'
import Slide4 from '../../assets/slide4.jpg'

function Hero() {
  return (
    <>
      <Swiper
        direction={'vertical'}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src={Slide1} alt="slide1" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide2} alt="slide2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide3} alt="slide3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Slide4} alt="slide4" />
        </SwiperSlide>
      </Swiper>
    </>
  )
}

export default Hero
