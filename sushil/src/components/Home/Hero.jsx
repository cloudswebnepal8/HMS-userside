// src/components/Home/Hero.jsx
const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:justify-between px-6 md:px-12 bg-white h-[100vh]">
      <div className="flex flex-col md:w-1/2 md:m-30 ">
        <div className="text-blue-600 text-lg md:text-xl font-bold">
          Adding care to your Life
        </div>
        <div className="text-3xl md:text-6xl text-blue-900 mt-3 font-bold leading-tight w-[600px]">
          Protecting and Taking care of Your Health
        </div>
        <button className="flex items-center justify-center bg-orange-400 hover:bg-orange-500 text-white italic px-5 py-2 rounded-lg h-[50px] w-[140px] mt-6 transition-colors">
          Read More
        </button>
      </div>
      <div className="mt-8 md:mt-0 md:w-1/2 flex justify-center">
        <img
          src="image.png"
          alt="Doctor"
          className="w-full max-w-[500px] h-[600px] rounded-lg mt-10"
        />
      </div>
    </div>
  );
};
export default Hero;