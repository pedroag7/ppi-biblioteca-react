import { Navigation, Pagination } from 'swiper/modules';
import livroCapa from '../../assets/dunabook.jpg';
import {Swiper, SwiperSlide } from 'swiper/react';

export function SwiperComponente(props){
    return(
        <Swiper modules={[Navigation, Pagination]}
        spaceBetween={10}
        slidesPerView={5}
        slidesPerGroup={5}
        navigation={true}
        loop={true}
        loopAddBlankSlides={true}
        pagination={{clickable: true}}
        className='mySwipper'>   
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
          <SwiperSlide><a href=""><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></a></SwiperSlide>
        </Swiper>
    )
}