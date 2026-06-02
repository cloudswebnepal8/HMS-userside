// import React from 'react'

// import {
//   FaTwitter,
//   FaInstagram,
//   FaLinkedinIn,
//   FaHome,
//   FaAmbulance, FaMedkit, FaSyringe, FaTint, FaUserMd, FaFlask, FaHeartbeat, FaStethoscope } from "react-icons/fa";

// const services = [
//   { icon: <FaMedkit className="text-blue-600 w-16 h-14" />,      label: "Surgery"     },
//   { icon: <FaSyringe className="text-blue-600 w-16 h-14" />,     label: "Vaccine"     },
//   { icon: <FaAmbulance className="text-blue-600 w-16 h-14" />,   label: "Emergency"   },
//   { icon: <FaStethoscope className="text-blue-600 w-16 h-14" />, label: "Diagnostics" },
//   { icon: <FaUserMd className="text-blue-600 w-16 h-14" />,      label: "Consultation"},
//   { icon: <FaHeartbeat className="text-blue-600 w-16 h-14" />,   label: "Cardiology"  },
//   { icon: <FaTint className="text-blue-600 w-16 h-14" />,        label: "Blood Bank"  },
//   { icon: <FaFlask className="text-blue-600 w-16 h-14" />,       label: "Lab Tests"   },
// ];

//  const Services1 = () => {
//   return (
//     <section className=" py-20 px-6">
//         <div className=" flex flex-col  ">
//         <h2 className="flex justify-center text-blue-600 text-4xl font-bold  ">Services</h2>
//         <div className="flex justify-center ">
//         <button className=" flex bg-blue-700 w-[300px] h-[40px] rounded-lg  mt-3 ml-2">
//         <FaHome className=" ml-11 w-6   h-10"></FaHome>
  
//         <span className="text-white text-1xl mt-2 ml-2 ">Home </span>
//       <span className="text-white text-1xl mt-2 ml-10">Services </span>
      
//         </button>
//         </div>
//     </div>
//     <div className="py-30 ">

   
//     </div>
//     </section>
//   )
// }
// export default Services1;
import React from "react";
import { Link } from "react-router-dom";

import {
  FaShieldAlt,
  FaBriefcaseMedical,
  FaSyringe,
  FaAmbulance,
  FaStethoscope,
  FaPrescriptionBottleAlt,
  FaTwitter,
 FaInstagram,
 FaLinkedinIn,
  FaHome,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Operations",
    icon: <FaShieldAlt />,
  },
  {
    id: 2,
    title: "Surgery",
    icon: <FaBriefcaseMedical />,
  },
  {
    id: 3,
    title: "Vaccine",
    icon: <FaSyringe />,
  },
  {
    id: 4,
    title: "Emergency",
    icon: <FaAmbulance />,
  },
  {
    id: 5,
    title: "Diagnostics",
    icon: <FaStethoscope />,
  },
  {
    id: 6,
    title: "Treatment",
    icon: <FaPrescriptionBottleAlt />,
  },
];

const Services = () => {
  return (
    
        <section className=" py-20 px-6">
         <div className=" flex flex-col  ">
        <h2 className="flex justify-center text-blue-600 text-4xl font-bold  ">Services</h2>
       <div className="flex justify-center ">
       <Link
                   to="/home"
                   className="flex bg-blue-700 w-[300px] h-[40px] justify-center items-center rounded-lg hover:bg-blue-800"
                 >
                   <FaHome className=" w-6 h-10" />
                   <span className="text-white text-xl  ml-2">Home</span>
                   <span className="text-white text-xl  ml-8">Services</span>
                 </Link>
       
        </div>
     </div>
     <div className="mt-40 ">

      <div className=" mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        
        {services.map((service) => (
          <div
            key={service.id}
            className="relative bg-white rounded-[30px] p-10 overflow-hidden border border-[#ecebff] shadow-sm hover:shadow-xl transition duration-300"
          >
            
            {/* Background Wave */}
            <div className="absolute inset-0 opacity-40">
              <svg
                className="w-full h-full"
                viewBox="0 0 600 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 40C80 20 120 80 200 60C280 40 320 0 400 40C480 80 520 120 600 100"
                  stroke="#d9d7ff"
                  strokeWidth="2"
                />
                <path
                  d="M0 90C80 70 120 130 200 110C280 90 320 50 400 90C480 130 520 170 600 150"
                  stroke="#d9d7ff"
                  strokeWidth="2"
                />
                <path
                  d="M0 140C80 120 120 180 200 160C280 140 320 100 400 140C480 180 520 220 600 200"
                  stroke="#d9d7ff"
                  strokeWidth="2"
                />
                <path
                  d="M0 190C80 170 120 230 200 210C280 190 320 150 400 190C480 230 520 270 600 250"
                  stroke="#d9d7ff"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Content */}
            <div className="relative z-10">
              
              {/* Icon Box */}
              <div className="w-40 h-40 rounded-[22px] border border-[#e7e6ff] bg-white flex items-center justify-center text-[#5a5ce6] text-6xl">
                {service.icon}
              </div>

              {/* Title */}
              <h2 className="mt-10 text-5xl font-bold text-[#1d267d]">
                {service.title}
              </h2>
            </div>
          </div>
        ))}
</div>
      </div>
    </section>
  );
};

export default Services;