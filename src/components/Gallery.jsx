import React from 'react';
import { BsStars } from 'react-icons/bs';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import gallery1 from '../assets/gallery_1.png';
import gallery2 from '../assets/gallery_2.png';
import gallery3 from '../assets/gallery_3.png';
import gallery4 from '../assets/gallery_4.png';
import gallery5 from '../assets/gallery_5.png';

import './Gallery.css';

const images = [gallery1, gallery2, gallery3, gallery4, gallery5];

const Gallery = () => {
    return (
        <section className="section-padding gallery-section">
            <div className="container-wide">

                {/* Header */}
                <div className="text-center mb-5">
                    <span className="sub-tag-center"><BsStars className="sparkle-icon" /> Our gallery</span>
                    <h2 className="section-title-large">
                        Feast your eyes on our fresh creations<br />
                        and <em>bakery delights</em>
                    </h2>
                </div>

                {/* Swiper Carousel */}
                <div className="gallery-carousel-wrapper">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        navigation
                        autoplay={{ delay: 3000 }}
                        loop={true}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 4 },
                        }}
                        className="gallery-swiper"
                    >
                        {images.map((img, index) => (
                            <SwiperSlide key={index}>
                                <div className="gallery-item">
                                    <img src={img} alt={`Gallery ${index + 1}`} />
                                    <div className="gallery-overlay">
                                        <span className="plus-icon">+</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                        {/* Duplicate images to simulate more content for loop */}
                        {images.map((img, index) => (
                            <SwiperSlide key={`dup-${index}`}>
                                <div className="gallery-item">
                                    <img src={img} alt={`Gallery Dup ${index + 1}`} />
                                    <div className="gallery-overlay">
                                        <span className="plus-icon">+</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </div>
        </section>
    );
};

export default Gallery;
