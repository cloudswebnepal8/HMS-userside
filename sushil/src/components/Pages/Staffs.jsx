import { useState } from "react";

 const Staffs = () => {
  const [activeRole, setActiveRole] = useState("Nurse");

  const roles = ["Nurse", "Doctor", "Admin"];

  return (
    <div className="min-h-screen bg-[#f7f2f2] flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#f3f3f3] rounded-3xl p-10 shadow-sm">
        
        {/* Title */}
        <h1 className="text-6xl font-bold text-center mb-12">
          Login
        </h1>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setActiveRole(role)}
                className={`px-8 py-3 text-2xl font-semibold transition-all
                  ${
                    activeRole === role
                      ? "bg-white text-blue-600 border border-blue-500"
                      : "bg-white text-gray-900"
                  }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Profile */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-32 h-32 rounded-full bg-orange-400 flex items-center justify-center text-6xl">
            👨‍⚕️
          </div>

          <p className="mt-4 text-2xl font-medium">
            ID - 100
          </p>

          <p className="text-2xl font-medium">
            Password - masai
          </p>
        </div>

        {/* Form */}
        <div className="space-y-8">
          <div>
            <label className="block text-3xl font-bold mb-3">
              {activeRole} ID
            </label>

            <input
              type="text"
              className="w-full h-16 rounded-lg bg-red-50 border-none outline-none px-5 text-xl"
            />
          </div>

          <div>
            <label className="block text-3xl font-bold mb-3">
              Password
            </label>

            <input
              type="password"
              className="w-full h-16 rounded-lg bg-red-50 border-none outline-none px-5 text-xl"
            />
          </div>

          {/* Submit Button */}
          <button className="w-full bg-[#eb8f8f] hover:bg-[#e67f7f] text-black font-bold text-3xl py-4 rounded-full transition-all mt-6">
            Submit
          </button>
        </div>

        {/* Forgot Password */}
        <div className="text-center mt-6 text-xl">
          <span>Forget Password? </span>

          <button className="text-blue-600 hover:underline">
            Get it on Email !
          </button>
        </div>
      </div>
    </div>
  );
}
export default Staffs;