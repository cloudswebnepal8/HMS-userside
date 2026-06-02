import React, { useState } from 'react';
import { FaAmbulance, FaMedkit, FaSyringe, FaTint, FaUserMd, FaFlask, FaHeartbeat, FaStethoscope } from "react-icons/fa";

const services = [
  { icon: <FaMedkit className="text-blue-600 w-16 h-14" />,      label: "Surgery"     },
  { icon: <FaSyringe className="text-blue-600 w-16 h-14" />,     label: "Vaccine"     },
  { icon: <FaAmbulance className="text-blue-600 w-16 h-14" />,   label: "Emergency"   },
  { icon: <FaStethoscope className="text-blue-600 w-16 h-14" />, label: "Diagnostics" },
  { icon: <FaUserMd className="text-blue-600 w-16 h-14" />,      label: "Consultation"},
  { icon: <FaHeartbeat className="text-blue-600 w-16 h-14" />,   label: "Cardiology"  },
  { icon: <FaTint className="text-blue-600 w-16 h-14" />,        label: "Blood Bank"  },
  { icon: <FaFlask className="text-blue-600 w-16 h-14" />,       label: "Lab Tests"   },
];

const VISIBLE = 3;

const Services = () => {
  const [current, setCurrent] = useState(0);
  const maxIndex = services.length - VISIBLE;

  const goTo = (i) => setCurrent(Math.max(0, Math.min(i, maxIndex)));

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">


      <div className="flex flex-col justify-center pl-11 pr-6 min-w-[360px]">
        <h2 className="text-orange-500 font-bold text-2xl">Services</h2>
        <p className="text-blue-800 font-bold text-4xl w-[420px] mt-4 leading-tight">
          We Cover A Big Variety Of Medical Services
        </p>
        <p className="text-gray-500 text-base w-[340px] mt-6">
          We provide the special tips and advice's of health care treatment.
        </p>
        <button className="bg-orange-500 hover:bg-orange-400 transition-colors text-white rounded-lg w-[150px] h-[50px] mt-7 font-semibold">
          All Services
        </button>
      </div>

      <div className="flex flex-col justify-center flex-1 overflow-hidden py-10 pr-10">

        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(calc(-${current} * (100% / ${VISIBLE} + 0.44rem)))` }}
          >
            {services.map((svc, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex flex-col border-2 border-blue-300 rounded-3xl"
                style={{ width: `calc(100% / ${VISIBLE} - 1rem)` }}
              >

                <button className="bg-white rounded-xl border border-purple-200 m-5 h-[129px] flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                  {svc.icon}
                </button>
                <h2 className="font-bold text-blue-800 text-3xl mt-2 mb-6 ml-10">
                  {svc.label}
                </h2>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 mt-8 justify-center">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${
                current === i
                  ? "bg-blue-700 w-5 h-2.5"
                  : "bg-blue-200 w-2.5 h-2.5 hover:bg-blue-400"
              }`}
              aria-label={`Slide ${ i + 1}`}
            />
          ))}
        </div>
      </div> 
    </div>
  );
};
export default Services;


