import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Trophy } from "lucide-react";

import logo from "@/assets/logo.png";

const Navbar = () => {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigation Links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "News", path: "/news" },
    { name: "Clubs", path: "/clubs" },
    { name: "Matches", path: "/matches" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },

  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#0B1220] border-b border-white/10">

      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Main Navbar */}
        <div className="h-20 flex items-center justify-between">

          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3">

            <img
              src={logo}
              alt="Punjab Football Logo"
              className="w-12 h-12 object-contain"
            />

            <div>
              <h1 className="text-white text-lg font-bold tracking-wide">
                PUNJAB <span className="text-green-400">FOOTBALL</span>
              </h1>

              <p className="text-gray-400 text-[10px] tracking-[3px]">
                CLUBS ASSOCIATION
              </p>
            </div>

          </Link>


          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">

            {navLinks.map((link) => (

              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `text-sm font-semibold transition duration-300 ${
                    isActive
                      ? "text-green-400"
                      : "text-gray-300 hover:text-green-400"
                  }`
                }
              >
                {link.name}
              </NavLink>

            ))}

          </div>


          {/* Desktop Authentication Buttons */}
          <div className="hidden lg:flex items-center gap-5">

            <Link
              to="/auth/login"
              className="text-white text-sm font-semibold hover:text-green-400 transition"
            >
              Login
            </Link>

            <Link
              to="/auth/register"
              className="bg-green-500 hover:bg-green-600 text-[#0B1220] px-5 py-3 rounded-md text-sm font-bold transition duration-300"
            >
              Register Your Team
            </Link>

          </div>


          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >

            {isMenuOpen ? (
              <X size={27} />
            ) : (
              <Menu size={27} />
            )}

          </button>

        </div>


        {/* Mobile Navigation Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen
              ? "max-h-[600px] opacity-100 pb-6"
              : "max-h-0 opacity-0"
          }`}
        >

          <div className="border-t border-white/10 pt-4">

            {/* Mobile Navigation Links */}
            <div className="flex flex-col gap-1">

              {navLinks.map((link) => (

                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-md text-sm font-semibold transition ${
                      isActive
                        ? "bg-green-500/10 text-green-400"
                        : "text-gray-300 hover:bg-white/5 hover:text-green-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>

              ))}

            </div>


            {/* Mobile Authentication Buttons */}
            <div className="flex gap-3 mt-5">

              <Link
                to="/auth/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 text-center border border-gray-600 text-white py-3 rounded-md text-sm font-semibold hover:border-green-400 transition"
              >
                Login
              </Link>

              <Link
                to="/auth/register"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 text-center bg-green-500 text-[#0B1220] py-3 rounded-md text-sm font-bold hover:bg-green-600 transition"
              >
                Register
              </Link>

            </div>

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;
