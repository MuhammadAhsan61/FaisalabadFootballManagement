
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-5 mt-auto">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} MyWebsite.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
