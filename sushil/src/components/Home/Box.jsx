
const Box = () => {
  return (
    <div className="  flex flex-wrap w-full h-[300px]  gap-9  ">
      <div className=" bg-white rounded-xl shadow-lg px-8 py-6 text-center md:w-[330px] hover:bg-blue-900 hover:text-white ">
        <p className="text-8xl font-bold text-orange-500 mt-9  ">10+</p>
        <p className="text-xl font-semibold  mt-2">
          Years With You
        </p>
      </div>
       <div className="bg-white rounded-xl shadow-lg px-8 py-6 text-center md:w-[330px] hover:bg-blue-900 hover:text-white">
        <h1 className="text-8xl font-bold text-orange-500 mt-9 hover:text-blue-200">200+</h1>
        <p className="text-xl font-semibold  mt-2">
          Awards
        </p>
      </div>
       <div className="bg-white rounded-xl shadow-lg px-8 py-6 text-center md:w-[330px] hover:bg-blue-900 hover:text-white">
        <h1 className="text-8xl font-bold text-orange-500 mt-9 hover:text-blue-200">25+</h1>
        <p className="text-xl font-semibold  mt-2">
          Doctors
        </p>
      </div>
       <div className="bg-white rounded-xl shadow-lg px-8 py-6 text-center md:w-[330px] hover:bg-blue-900 hover:text-white">
        <h1 className="text-8xl font-bold text-orange-500 mt-9 hover:text-blue-200">8000+</h1>
        <p className="text-xl font-semibold  mt-2">
          Satisfied Patients
        </p>
      </div>
    </div>
  );
}
export default Box;