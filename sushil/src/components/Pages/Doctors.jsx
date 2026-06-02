import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaHome,
  FaArrowUp,
} from "react-icons/fa";

const doctors = [
  {
    id: 1,
    name: "Dr. Piyush Agrawal",
    role: "Dentist",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Dr. Rajendra Patel",
    role: "Cardiologist",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Dr. Salman Ajani",
    role: "Neurologist",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Dr. Sushil Shrestha",
    role: "Everything",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Dr. hero awal",
    role: "Dentist",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Dr. Piyush Agrawal",
    role: "Dentist",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
  },
];

const Doctors = () => {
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
    <section className="bg-[#f7f7fb] py-20 px-6">
      <div className="flex flex-col">
        <h2 className="flex justify-center text-blue-600 text-4xl font-bold">
          Doctors
        </h2>
        <div className="flex mt-6 justify-center">
          <Link
            to="/home"
            className="flex bg-blue-700 w-[300px] h-[40px] justify-center items-center rounded-lg hover:bg-blue-800 gap-3"
          >
            <FaHome className="w-6 h-10" />
            <span className="text-white text-xl ml-2">Home</span>
            <span className="text-white text-xl ml-5">Doctors</span>
          </Link>
        </div>
      </div>

      <div className="py-30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white border border-[#d9d7ff] rounded-[30px] p-10 text-center shadow-sm hover:shadow-xl transition duration-300"
            >
              {/* Shape Design */}
              <div className="relative w-[260px] h-[260px] mx-auto mb-10">
                <div className="absolute inset-0 border-2 border-[#d9d7ff] rounded-[35%] rotate-12"></div>
                <div className="absolute inset-6 border-2 border-[#ffd9c7] rounded-[35%] -rotate-6"></div>
                <div className="absolute inset-[55px] overflow-hidden rounded-[35%] bg-gray-200">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Doctor Info */}
              <h2 className="text-3xl font-semibold text-[#1d267d]">
                {doctor.name}
              </h2>
              <p className="text-[#ff7a2f] text-xl mt-2 font-medium">
                {doctor.role}
              </p>

              {/* Social Icons */}
              <div className="flex justify-center gap-4 mt-8">
                <button className="w-14 h-14 rounded-xl bg-[#5a5ce6] text-white flex items-center justify-center text-xl hover:scale-110 transition">
                  <FaTwitter />
                </button>
                <button className="w-14 h-14 rounded-xl bg-[#5a5ce6] text-white flex items-center justify-center text-xl hover:scale-110 transition">
                  <FaInstagram />
                </button>
                <button className="w-14 h-14 rounded-xl bg-[#5a5ce6] text-white flex items-center justify-center text-xl hover:scale-110 transition">
                  <FaLinkedinIn />
                </button>
              </div>
            </div>
          ))}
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

export default Doctors;
