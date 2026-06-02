import React from 'react'
import{
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaHome,
} from "react-icons/fa";

const doctors = [
  {
    id: 1,
    name: "ER.Saujan Koirala",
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
];


const Creators = () => {
  return (
    <section className="bg-[#f7f7fb] py-20 px-6">
    <div className="flex justify-center">
        <div className=" flex flex-col py-5 px-8 gap-3">
    <h2 className=" text-orange-400 ml-22 font-bold text-2xl">Our Team</h2>
    <span className=" text-4xl text-blue-900 font-bold ">Meet the creators </span>
</div>
</div>
<div className="py-30 ">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white border border-[#d9d7ff] rounded-[30px] p-10 text-center shadow-sm hover:shadow-xl transition duration-300"
          >
            {/* Shape Design */}
            <div className="relative w-[260px] h-[260px] mx-auto mb-10">
              
              {/* Outer Shape */}
              <div className="absolute inset-0 border-2 border-[#d9d7ff] rounded-[35%] rotate-12"></div>

              {/* Inner Shape */}
              <div className="absolute inset-6 border-2 border-[#ffd9c7] rounded-[35%] -rotate-6"></div>

              {/* Doctor Image */}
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

</section>

  
  )
}

export default Creators