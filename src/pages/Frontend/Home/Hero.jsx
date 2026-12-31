import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const imgUrl =
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2000";

const Hero = () => {
  return (
    <section
      style={{ backgroundImage: `url(${imgUrl})` }}
      className="relative flex min-h-[520px] w-full items-center bg-cover bg-center bg-no-repeat sm:min-h-[calc(100vh-80px)]"
    >

      {/* Dark Background Overlay */}
      <div className="absolute inset-0 bg-[#07111f]/80"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07111f]/40 via-[#07111f]/60 to-[#07111f]/90"></div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">

        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-green-400 sm:text-sm">
            Punjab Football Clubs Association
          </p>

          <h1 className="text-3xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            United by <span className="text-green-400">Football.</span>
            <span className="block">Driven by Passion.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
            Clubs, matches, and football stories across Punjab.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <Link
              to="/clubs"
              className="flex w-full items-center justify-center gap-3 rounded-md bg-green-500 px-6 py-3.5 text-sm font-bold text-[#07111f] transition duration-300 hover:bg-green-600 sm:w-auto"
            >
              Explore Clubs
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/matches"
              className="flex w-full items-center justify-center gap-3 rounded-md border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-[#07111f] sm:w-auto"
            >
              <Play size={18} />
              View Matches
            </Link>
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