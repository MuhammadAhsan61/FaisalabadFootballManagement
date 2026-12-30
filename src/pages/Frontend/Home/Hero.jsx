import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Trophy, Play } from "lucide-react";

const imgUrl =
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2000";

const Hero = () => {
  return (
    <section
      style={{ backgroundImage: `url(${imgUrl})` }}
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
    >

      {/* Dark Background Overlay */}
      <div className="absolute inset-0 bg-[#07111f]/80"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07111f] via-[#07111f]/70 to-transparent"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 py-32">

        <div className="max-w-3xl">


          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white leading-tight">

            UNITED BY
            <span className="block text-green-400">
              FOOTBALL.
            </span>

            DRIVEN BY
            <span className="block">
              PASSION.
            </span>

          </h1>


          {/* Description */}
          <p className="text-gray-300 text-base sm:text-lg leading-8 mt-7 max-w-2xl">

            Discover football clubs across Punjab, follow the latest matches,
            explore teams, and become part of a growing football community.

          </p>


          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-9">

            <Link
              to="/teams"
              className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-[#07111f] px-7 py-4 rounded-md font-bold transition duration-300"
            >
              Explore Clubs

              <ArrowRight size={19} />

            </Link>


            <Link
              to="/matches"
              className="flex items-center gap-3 border border-white/40 hover:bg-white hover:text-[#07111f] text-white px-7 py-4 rounded-md font-semibold transition duration-300"
            >

              <Play size={18} />

              View Matches

            </Link>

          </div>


          {/* Bottom Information */}
          <div className="flex flex-wrap items-center gap-8 mt-16 pt-8 border-t border-white/20">

            <div>
              <h3 className="text-2xl font-bold text-white">
                FOOTBALL
              </h3>

              <p className="text-gray-400 text-xs mt-1 tracking-wider">
                ONE COMMUNITY
              </p>
            </div>


            <div className="h-10 w-px bg-white/20"></div>


            <div>
              <h3 className="text-2xl font-bold text-white">
                PUNJAB
              </h3>

              <p className="text-gray-400 text-xs mt-1 tracking-wider">
                ONE PASSION
              </p>
            </div>


          </div>

        </div>

      </div>


      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden md:block">

        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">

          <div className="w-1 h-2 bg-green-400 rounded-full animate-bounce"></div>

        </div>

      </div>

    </section>
  );
};

export default Hero;