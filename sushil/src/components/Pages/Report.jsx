import React from 'react'
import { Link } from "react-router-dom";

import {
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaHome,
} from "react-icons/fa";

const Report = () => {
  return (
        <section className="bg-[#f7f7fb] py-20 px-6">
        <div className=" flex flex-col gap-4  ">
        <h2 className=" flex justify-center text-blue-600 text-4xl font-bold">Report</h2>
        <div className="flex justify-center ">
     <Link
            to="/home"
            className="flex bg-blue-700 w-[300px] h-[40px] justify-center items-center rounded-lg hover:bg-blue-800"
          >
            <FaHome className=" w-6 h-10" />
            <span className="text-white text-xl  ml-2">Home</span>
            <span className="text-white text-xl  ml-8">Report</span>
          </Link>
        </div>
    </div>

    <div className=" py-30 ">
    <div className=" flex justify-center text-4xl font-bold text-blue-500">No reports available
</div>
    <div className=" flex justify-center text-4xl font-bold text-red-500">Please login!
</div>







    </div>

    </section>
  )
}

export default Report