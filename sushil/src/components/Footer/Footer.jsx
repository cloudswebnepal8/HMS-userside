import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-white w-full px-10 py-10 mt-20  ">

     
      <div className="flex  justify-between ">

        {/* Column 1 - Brand */}
        <div className="flex flex-col gap-4 max-w-[220px]  ">
          <div className="flex items-center gap-2 ml-15">
            <img src="image5.png" alt="Medicare Logo" className="w-8 h-8" />
            <h2 className="text-2xl font-bold text-indigo-900 tracking-widest">MEDICARE</h2>
          </div>
          <p className="text-black-400 text-xl ml-15 w-80 ">
            Protecting and Taking Care To Of Your Health
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl font-bold text-indigo-900">Quick Links</h3>
          <div className="w-40 h-1 bg-indigo-600"></div>
          <ul className="flex flex-col gap-4 mt-1 text-1xl">
            <li className="flex items-center gap-4 text-gray-700  hover:text-indigo-600">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-900"></span>
              Doctors
            </li>
            <li className="flex items-center  gap-4 hover:text-indigo-600  ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              Creators
            </li>
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600 ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              About Us
            </li>
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600 ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              Services
            </li>
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600 ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              Booking
            </li>
          </ul>
        </div>

        {/* Column 3 - Our Services */}
        <div className="flex flex-col gap-3">
          <h3 className="text-3xl font-bold text-indigo-900">Our Services</h3>
          <div className="w-30 h-1 bg-indigo-700"></div>
          <ul className="flex flex-col gap-4 mt-3">
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600  ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              Dental Care
            </li>
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600  ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              ENT Clinic
            </li>
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600  ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              Cardiology
            </li>
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600  ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              Precise Diagnosis
            </li>
            <li className="flex items-center gap-4 text-gray-700 hover:text-indigo-600 ">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-800"></span>
              Ambulance Services
            </li>
          </ul>
        </div>

        {/* Column 4 - More About Us */}
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl font-bold text-indigo-900">More About us</h3>
          <div className="w-30 h-1 bg-indigo-700"></div>
          <div className="flex gap-5 mt-2">
            <FaFacebook className="text-indigo-700 w-9 h-9 cursor-pointer hover:text-indigo-500" />
            <FaTwitter className="text-indigo-700 w-9 h-9 cursor-pointer hover:text-indigo-500" />
            <FaInstagram className="text-indigo-700 w-9 h-9 cursor-pointer hover:text-indigo-500" />
            <FaLinkedin className="text-indigo-700 w-9 h-9 cursor-pointer hover:text-indigo-500" />
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 mt-20 pt-5 text-center">
        <p className="text-[20px] text-gray-800">
          Copyright © 2023 Redesign & Redeveloped by{" "}
          <span className="text-orange-500 font-medium">Piyush Agrawal</span>
        </p>
      </div>

    </div>
  );
};

export default Footer;
