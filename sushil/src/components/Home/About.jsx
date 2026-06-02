
import { FaAmbulance, FaBed, FaSyringe, FaTint, FaUserMd } from "react-icons/fa";

const About = () => {
  return (
    <div className="flex  h-[100vh]">
    <div className="  flex flex-wrap  mt-30 md:w-400px gap-5 items-center">
         <img
      src="image1.png"
      alt="Doctor"
      className="w-full max-w-[400px] md:max-w-[300px] h-[230px] rounded-r-[60px] rounded-bl-[60px ] mt-15   "
    />
     <img
      src="image3.png"
      alt="Doctor"
      className="w-full max-w-[350px] md:max-w-[300px] h-[300px] rounded-r-[60px] rounded-tl-[60px] mt-5 ml-2 "
    />
     <img
      src="image2.png"
      alt="Doctor"
      className="w-full max-w-[400px] md:max-w-[300px] h-[300px] rounded-l-[60px] rounded-br-[60px]  "
    /> 
    <div className="flex-col  bg-blue-200   md:w-[220px] md:h-[220px] rounded-l-[60px] rounded-tr-[60px] border-2 border-blue-600  ">
    <h2  className="text-9xl  ml-4 font-bold text-blue-700">10 </h2>
    <p className="font-bold ml-8 text-blue-900 text-2xl  ">years of experience</p>
    </div>
    </div>
     


    <div className="flex flex-col  mt-50 ">
      <h2 className="text-2xl font-bold text-orange-500 md:ml-40  ">About Us</h2>
      <p className="mt-6 text-gray-600 font-bold text-4xl md:ml-40">
        The Great Place Of Medical Hospital Center
      </p>
      <p className="text-gray-600  text-1xl md:ml-40 mt-4"> We provide the special tips and advice’s of heath care treatment and high level of best technology involve in the our hospital.</p>
      <div className=" flex flex-wrap  md:w-200px gap-6 items-center md:ml-40 md:mt-6 ">
        <button className="  gap-10 border-1 border-blue-500 flex items-center  bg-white-400  text-black  rounded-lg h-[50px] w-[140px] md:h-[60px] md:w-[300px] mt-6 md:mt-9 md:ml-0">
          <FaAmbulance className=" rounded-r-4xl  px-2  border-r-2  text-blue-600 w-15 h-15 bg-blue-200 " />
          <span className="text-blue-600 font-semibold">Emergency Help</span>
        </button>
         <button className=" gap-10 border-1  border-blue-500 flex items-center  bg-white-400  text-black    rounded-lg h-[50px] w-[140px] md:h-[60px] md:w-[300px] mt-6 md:mt-9 md:ml-0 ">
          <FaBed className=" rounded-r-4xl  px-2  border-r-2  text-blue-600 w-15 h-15 bg-blue-200" />
          <span className="text-blue-600 font-semibold">Qualified Doctors</span>"
        </button>
        <button className=" gap-10 border-1  border-blue-500 flex items-center  bg-white-400  text-black    rounded-lg h-[50px] w-[140px] md:h-[60px] md:w-[300px] mt-6 md:mt-9 md:ml-0 ">
          <FaTint className="rounded-r-4xl  px-2  border-r-2  text-blue-600 w-15 h-15 bg-blue-200" />
          <span className="text-blue-600 font-semibold">Best Professionals</span>"
         </button> 
         <button className=" gap-10 border-1  border-blue-500 flex items-center  bg-white-400  text-black    rounded-lg h-[50px] w-[140px] md:h-[60px] md:w-[300px] mt-6 md:mt-9 md:ml-0 ">
          <FaSyringe className="rounded-r-4xl  px-2  border-r-2  text-blue-600 w-15 h-15 bg-blue-200" />
          <span className="text-blue-600 font-semibold">Medical Treatment</span>"
        </button>  
      </div>
      </div>
       
   
    </div>

  );
};

export default About;

