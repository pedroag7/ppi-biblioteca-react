import { Navigation, Pagination } from 'swiper/modules';
import livroCapa from '../../assets/dunabook.jpg';
import {Swiper, SwiperSlide } from 'swiper/react';
import { NavLink } from 'react-router-dom';

export function SwiperComponente(props){
    return(
        <Swiper modules={[Navigation, Pagination]}
        slidesPerView={5}
        slidesPerGroup={5}
        navigation={true}
        loop={true}
        loopAddBlankSlides={true}
        pagination={{clickable: true}}
        className='mySwipper'>   
          <SwiperSlide><NavLink to="/livro"><img src={livroCapa} className="w-20 h-24 rounded-lg object-cover"/></NavLink></SwiperSlide>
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