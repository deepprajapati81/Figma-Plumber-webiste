import Smaple from "./Smaple";
import { AssetsContainer } from "../../assets/assets";

const Work = () => {
  const { vector } = AssetsContainer();
  return (
    <div
      className="lg:py-25 lg:px-16 md:py-20 md:px-1 py-12 px-5 w-full  min-h-screen  flex  flex-col  items-center gap-y-7"
    >
      <div className="flex flex-col gap-y-7 justify-center items-center  text-center  wrap-break-word ">
        <h5 className="text-[#2196F3] flex items-center justify-center font-semibold text-[20px]/6 p-2.5 gap-x-2.5">
          Featured Projects{" "}
          <span>
            <img src={vector} alt="vector"  />
          </span>
        </h5>
        <h1 className="text-[#00296C] text-[40px]/12 font-bold  ">Our Recent Works</h1>
        <div className=" justify-center items-center hidden sm:flex gap-x-10">
          {" "}
          <h4 className="text-[#00296C] text-[20px]/6 font-bold underline ">All Projects</h4>
          <h4 className="text-[#00296C] text-[20px]/6">Commercial Services</h4>
          <h4 className="text-[#00296C] text-[20px]/6">Residential Services</h4>
          <h4 className="text-[#00296C] text-[20px]/6">Emergency Services</h4>
        </div>
      </div>
      <div>
        <Smaple />
      </div>
    </div>
  );
};

export default Work;
