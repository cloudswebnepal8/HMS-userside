import { useState } from "react";
import { Link } from "react-router-dom";


const Navbar = () => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (

    <nav className="w-full bg-white shadow-sm px-8 py-4 flex items-center justify-between relative z-50">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 bg-green-500 rounded-md flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
          <Link to="/" className="text-2xl font-bold text-indigo-900 tracking-wide">
  MEDICARE
</Link>
        {/* <span className="text-2xl font-bold text-indigo-900 tracking-wide">MEDICARE</span> */}
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {/* Doctors */}
        {/* <a href="#" className="text-gray-600 font-medium hover:text-indigo-700 transition-colors">
          Doctors
        </a> */}   
          <Link to="/doctors" className="text-gray-600 font-medium hover:text-indigo-700">
  Doctors
</Link>

        {/* About Us Dropdown */}

<div className="relative">
  <button
    onClick={() => { setAboutOpen(!aboutOpen); setLoginOpen(false); }}
    className="flex items-center gap-1 text-gray-600 font-medium hover:text-indigo-700 transition-colors"
  >
    About us
    <svg className={`w-4 h-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </button>
  {aboutOpen && (
    <div className="absolute top-8 left-0 bg-white rounded-xl shadow-lg border border-gray-100 py-2 min-w-[160px]">
      <Link
        to="/creators"
        onClick={() => setAboutOpen(false)}
        className="block px-4 py-2 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
      >
        Creators
      </Link>
      <Link
        to="/services"
        onClick={() => setAboutOpen(false)}
        className="block px-4 py-2 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
      >
        Services
      </Link>
    </div>
  )}
</div>

        {/* Booking */}
         <Link to="/booking" className="text-gray-600 font-medium hover:text-indigo-700">
  Booking
</Link>

        {/* Login Dropdown */}
        <div className="relative">
  <button
    onClick={() => { setLoginOpen(!loginOpen); setAboutOpen(false); }}
    className="flex items-center gap-1 text-gray-600 font-medium hover:text-indigo-700 transition-colors"
  >
    Login
    <svg className={`w-4 h-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </button>
  {loginOpen && (
    <div className="absolute top-8 left-0 bg-white rounded-xl shadow-lg border border-gray-100 py-2 min-w-[160px]">
      <Link
        to="/patients"
        onClick={() => setloginOpen(false)}
        className="block px-4 py-2 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
      >
        Patients
      </Link>
      <Link
        to="/staffs"
        onClick={() => setloginOpen(false)}
        className="block px-4 py-2 text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
      >
        Staffs
      </Link>
    </div>
  )}
</div>
       

        {/* Report Button */}
        <Link to="/report" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors">
          REPORT
          <span className="bg-white/20 rounded p-0.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-gray-600"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 flex flex-col py-4 px-8 gap-4 md:hidden">
          <a href="#" className="text-gray-600 font-medium hover:text-indigo-700">Doctors</a>
          <a href="#" className="text-gray-600 font-medium hover:text-indigo-700">About us</a>
          <a href="#" className="text-gray-600 font-medium hover:text-indigo-700">Booking</a>
          <a href="#" className="text-gray-600 font-medium hover:text-indigo-700">Login</a>
          <button className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2 rounded-lg w-full">
            REPORT
          </button>
        </div>
      )}
       </nav>
       
 );
};
 
 

export default Navbar;
