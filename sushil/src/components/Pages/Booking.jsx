import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaHome,
  FaArrowUp,
} from "react-icons/fa";

const Booking = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when user scrolls down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-30 px-8">
      <div className="flex flex-col">
        <h2 className="flex justify-center text-blue-600 text-6xl font-bold">
          Booking
        </h2>
        <div className="flex justify-center">
          <Link
            to="/home"
            className="flex bg-blue-700 w-[300px] h-[40px] justify-center items-center rounded-lg hover:bg-blue-800"
          >
            <FaHome className="w-6 h-10" />
            <span className="text-white text-xl ml-2">Home</span>
            <span className="text-white text-xl ml-8">Booking</span>
          </Link>
        </div>
      </div>

      <div className="py-30">
        <div className="min-h-screen bg-[#eeeef8] flex items-center px-6 py-20 rounded-3xl">
          {/* Two column layout */}
          <div className="flex flex-col md:flex-row items-center gap-20 ml-23 mt-15">
            {/* LEFT - Form Card */}
            <div className="bg-white rounded-3xl shadow-lg px-8 py-10 w-full max-w-[600px] border border-indigo-100">
              <h2 className="text-3xl font-bold text-indigo-900 text-center mb-9">
                Book Appointment
              </h2>

              <input
                type="email"
                placeholder="email"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-400 text-sm outline-none focus:border-indigo-400"
              />

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-500 text-sm outline-none focus:border-indigo-400"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-500 text-sm outline-none focus:border-indigo-400"
              />

              <input
                type="text"
                placeholder="disease"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-500 text-sm outline-none focus:border-indigo-400"
              />

              <input
                type="number"
                placeholder="Age"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-500 text-sm outline-none focus:border-indigo-400"
              />

              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-700 text-sm font-semibold outline-none focus:border-indigo-400 bg-white">
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>

              <input
                type="text"
                placeholder="Address"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-500 text-sm outline-none focus:border-indigo-400"
              />

              <input
                type="date"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-500 text-sm outline-none focus:border-indigo-400"
              />

              <input
                type="time"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-6 text-gray-500 text-sm outline-none focus:border-indigo-400"
              />

              <button className="w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-3 rounded-xl text-base transition-colors duration-200">
                Book Now
              </button>
            </div>

            {/* RIGHT - Phone Illustration */}
            <div className="flex items-end justify-center relative w-full max-w-[800px]">
              <div className="relative z-20 w-[300px] h-[400px] bg-black rounded-[36px] p-2 shadow-2xl mr-16">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-3 bg-black rounded-full z-30"></div>

                <div className="w-full h-full bg-[#dce8f5] rounded-[28px] overflow-hidden flex flex-col gap-3 px-3 pt-8 pb-3">
                  {/* Calendar block */}
                  <div className="bg-white rounded-2xl p-3">
                    <p className="text-orange-500 font-bold text-xs mb-2 tracking-widest">
                      OCTOBER
                    </p>
                    <div className="grid grid-cols-4 gap-1.5">
                      <div className="bg-[#b5cde8] rounded-md h-7"></div>
                      <div className="bg-[#b5cde8] rounded-md h-7"></div>
                      <div className="bg-[#b5cde8] rounded-md h-7"></div>
                      <div className="bg-orange-400 rounded-md h-7"></div>
                      <div className="bg-[#b5cde8] rounded-md h-7"></div>
                      <div className="bg-[#b5cde8] rounded-md h-7"></div>
                      <div className="bg-[#b5cde8] rounded-md h-7"></div>
                      <div className="bg-[#b5cde8] rounded-md h-7"></div>
                    </div>
                  </div>

                  {/* Info card */}
                  <div className="bg-white rounded-2xl p-3 flex flex-col gap-1.5">
                    <div className="bg-[#b5cde8] rounded-md h-5 w-3/4"></div>
                    <div className="bg-gray-200 rounded h-2.5 w-full"></div>
                    <div className="bg-gray-200 rounded h-2.5 w-5/6"></div>
                    <div className="bg-gray-200 rounded h-2.5 w-4/6"></div>
                  </div>

                  {/* Profile card */}
                  <div className="bg-[#b5cde8] rounded-2xl p-3 flex items-start gap-2">
                    <div className="w-9 h-9 bg-white rounded-lg flex-shrink-0"></div>
                    <div className="flex flex-col gap-1.5 flex-1 mt-1">
                      <div className="bg-[#8aafd4] rounded h-2 w-full"></div>
                      <div className="bg-[#8aafd4] rounded h-2 w-5/6"></div>
                      <div className="bg-[#8aafd4] rounded h-2 w-4/6"></div>
                      <div className="bg-[#8aafd4] rounded h-2 w-3/6"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-to-top button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700 transition duration-300"
        >
          <FaArrowUp size={20} />
        </button>
      )}
    </section>
  );
};

export default Booking;
