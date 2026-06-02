import React from "react";

const Patients = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-20">
      <div className="w-full max-w-xl bg-white rounded-[40px] shadow-md p-10">
        
        {/* Logo */}
        <div className="flex justify-center mb-8 mr-5">
          <img
            src="/image5.png"
            alt="Medicare Logo"
            className="h-12 object-contain"
          />
          <span className=" text-3xl font-bold  "> MEDICARE </span>
        </div>

        {/* Patient ID */}
        <div className="mb-6">
          <h2 className="text-center text-3xl font-bold text-blue-900 mb-4">
            Patient ID
          </h2>

          <input
            type="text"
            placeholder="ID"
            className="w-full h-20 px-8 text-xl border-4 border-blue-300 rounded-2xl outline-none focus:border-blue-500"
          />
        </div>

        {/* Password */}
        <div className="mb-8">
          <h2 className="text-center text-3xl font-bold text-blue-900 mb-4">
            Password
          </h2>

          <input
            type="password"
            placeholder="Password"
            className="w-full h-16 px-6 text-lg border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Login Button */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xl font-medium py-4 rounded-xl transition">
          Login
        </button>

        {/* Forgot Section */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-medium text-gray-700 mb-6">
            Forgot Account Details?
          </h3>

          <input
            type="email"
            placeholder="Enter email"
            className="w-full h-14 px-4 border border-gray-400 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-12 py-4 text-xl rounded-xl transition">
            Send Mail
          </button>
        </div>
      </div>
    </div>
  );
};

export default Patients;