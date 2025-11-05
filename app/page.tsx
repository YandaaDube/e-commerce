"use client";
import Image from "next/image";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { useState } from "react";

// WigCard Props Type
interface WigCardProps {
  image: string;
  name: string;
  price: string;
}

// WigCard Component
const WigCard: React.FC<WigCardProps> = ({ image, name, price }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-2xl transition duration-300 flex flex-col items-center relative w-full max-w-[270px] sm:w-[270px]">
      {/* Heart */}
      <button
        onClick={() => setLiked(!liked)}
        className="absolute top-3 right-3 text-pink-500 hover:scale-110 transition-transform duration-200"
      >
        {liked ? <FaHeart /> : <FaRegHeart />}
      </button>

      {/* Image */}
      <Image
        src={image}
        alt={name}
        width={220}
        height={220}
        className="rounded-xl object-cover w-full h-auto"
      />

      {/* Info */}
      <h3
        className="mt-3 text-center text-lg sm:text-xl"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {name}
      </h3>
      <p
        className="text-pink-600 font-semibold mt-1 text-center"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {price}
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-4 px-3 gap-2">
        <button className="bg-pink-500 hover:bg-pink-600 text-white px-3 py-2 rounded-full text-sm flex items-center gap-2 transition-all w-full sm:w-1/2 justify-center">
          <FaShoppingCart />
          Add to Cart
        </button>
        <button className="border border-pink-500 text-pink-600 px-3 py-2 rounded-full text-sm flex items-center justify-center hover:bg-pink-50 transition-all w-full sm:w-1/2">
          Shop Now
        </button>
      </div>
    </div>
  );
};

// Main Home Component
const Home: React.FC = () => {
  // Videos Array for "Shop by Look"
  const videos = [
    { title: "Glam Waves", videoSrc: "/video1.mp4" },
    { title: "Sleek Straight", videoSrc: "/video2.mp4" },
    { title: "Curly Queen", videoSrc: "/video3.mp4" },
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="h-auto bg-[#FAD4E9]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 py-10 px-4 sm:px-6">
          {/* LEFT IMAGE */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start ml-0 md:ml-20">
            <Image
              src="/banner1.png"
              alt="banner1"
              width={500}
              height={400}
              className=" rounded-lg w-full h-auto max-w-[500px] shadow-2xl"
              priority
            />
          </div>

          {/* TEXT + RIGHT IMAGE */}
          <div className="relative w-full md:w-1/2 text-black flex flex-col justify-center items-center md:items-start">
            <div className="text-center md:text-left">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-2"
                style={{ fontFamily: "'Italianno', serif" }}
              >
                Flawless Results
              </h1>
              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight"
                style={{ fontFamily: "'Italiana', serif" }}
              >
                SEAMLESS <br /> EXTENSIONS
              </h1>
              <button className="bg-black w-44 h-10 text-white mt-6 hover:bg-pink-300 transition-colors shadow-lg hover:shadow-pink-300/50 transform hover:scale-105">
                <span style={{ fontFamily: "'Playfair Display', serif" }}>
                  Book Now
                </span>
              </button>
            </div>

            {/* SMALL RIGHT IMAGE */}
            <div className="absolute right-0 bottom-0 hidden lg:block">
              <Image
                src="/banner2.png"
                alt="banner2"
                width={500}
                height={400}
                className="hover:scale-105 transition-transform duration-300 w-full h-auto max-w-[300px] md:max-w-[500px] shadow-xl rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ICONS SECTION */}
      <section className="bg-black py-8 sm:py-16">
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 text-lg text-white px-4">
          {[
            { src: "/icon1.png", label: "About Us" },
            { src: "/icon2.png", label: "FAQs" },
            { src: "/icon3.png", label: "Services" },
            { src: "/icon4.png", label: "Testimonials" },
          ].map((item, index) => (
            <div
              key={index}
              className="group flex flex-col items-center transition-all duration-500 ease-in-out transform hover:-translate-y-3 hover:scale-105"
            >
              <div className="relative">
                <Image
                  src={item.src}
                  alt={item.label}
                  width={90}
                  height={90}
                  className="m-5 transition-transform duration-500 ease-in-out group-hover:rotate-6 group-hover:scale-110 w-16 h-16 sm:w-20 sm:h-20"
                  priority
                />
                <div className="absolute inset-0 rounded-full bg-pink-300 opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500"></div>
              </div>
              <span
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-white mt-3 text-lg sm:text-xl tracking-wide group-hover:text-[#FAD4E9] transition-colors duration-500"
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <h1
          className="text-center text-4xl sm:text-5xl md:text-6xl text-[#FAD4E9] mt-8 sm:mt-16 px-4"
          style={{ fontFamily: "'Italiana', serif" }}
        >
          BOOK WITH US
        </h1>
      </section>

      {/* CARDS SECTION */}
      <section className="bg-[#FAD4E9] text-black py-8 sm:py-16">
        <h1
          className="text-4xl sm:text-5xl md:text-6xl text-center mb-8 sm:mb-10 px-4"
          style={{ fontFamily: "'Italiana', serif" }}
        >
          BODYWAVE WIGS
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center gap-5 px-4">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <WigCard
              key={num}
              image={`/bodywave${num}.png`}
              name="6X6 HD Lace Glueless Wigs Virgin Human Hair"
              price="$300"
            />
          ))}
        </div>
      </section>

      {/* SHOP BY LOOK SECTION */}
     <section className="bg-pink-50 py-16 px-4">
  <div className="max-w-7xl mx-auto text-center">
    <h1 className="text-4xl font-bold text-pink-800 mb-12">Shop by Look</h1>
    <div className="grid md:grid-cols-3 gap-8">
      {videos.map((video) => (
        <div key={video.title} className="relative rounded-lg overflow-hidden shadow-lg flex flex-col">
          {/* Video */}
          <video
            className="w-full h-80 object-cover"
            src={video.videoSrc}
            controls
            muted
            autoPlay
            loop
            playsInline
          />
          {/* Title */}
          <div className="p-4 bg-white text-center">
            <h2 className="text-lg font-semibold text-pink-700 mb-4">{video.title}</h2>
            {/* Call-to-action button */}
            <button className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-full transition-colors">
              Shop Now
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

    </div>
  );
};

export default Home;
