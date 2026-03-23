import React, { useState, useEffect } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=400&fit=crop',
      title: 'Summer Collection 2026',
      subtitle: 'Up to 70% OFF on Premium Electronics',
      cta: 'Shop Now',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1555529669-e69e7f85f862?w=1200&h=400&fit=crop',
      title: 'Fashion Extravaganza',
      subtitle: 'Trending styles at unbeatable prices',
      cta: 'Explore',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200&h=400&fit=crop',
      title: 'Free Shipping Event',
      subtitle: 'Get FREE delivery on orders above Rs. 500',
      cta: 'Start Shopping',
      color: 'from-orange-500 to-red-500'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-xl">
      {/* Slide Image */}
      <div className="absolute inset-0">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} opacity-40`}></div>
      </div>

      {/* Slide Content */}
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <div className="text-white z-10 px-4 md:px-8 max-w-2xl animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4">{slide.title}</h2>
          <p className="text-lg md:text-2xl mb-6 md:mb-8 text-gray-100">{slide.subtitle}</p>
          <button className="bg-white text-gray-900 font-bold px-8 md:px-12 py-3 md:py-4 rounded-full hover:bg-gray-100 transition transform hover:scale-110 shadow-lg">
            {slide.cta}
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-100 text-gray-900 rounded-full p-2 md:p-3 transition z-20"
      >
        <HiChevronLeft className="text-2xl" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-100 text-gray-900 rounded-full p-2 md:p-3 transition z-20"
      >
        <HiChevronRight className="text-2xl" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full transition ${
              idx === currentSlide ? 'bg-white w-8' : 'bg-gray-400 hover:bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroBanner;
