import { AssetsContainer } from "../../assets/assets";

const Body = () => {
  const { Body, plumber } = AssetsContainer();
  return (
    <div className="overflow-x-hidden relative w-full min-h-screen lg:flex lg:items-center">
      <img
        src={Body}
        alt=""
        className=" object-cover absolute inset-0 h-full w-full "
      />

      <div className="relative z-10 max-w-7xl flex h-full justify-start lg:gap-y-10 md:gap-y-8 gap-y-6 ">
        <div className="flex flex-col gap-4 p-5 h-full text-center sm:mt-10  lg:text-start lg:mx-5 lg:w-[65%]  ">
          <h1 className="md:text-[40px]/12 lg:text-[48px]/15  text-[32px]/[40px] text-[#FFFFFF] font-bold">
            Plumbing Experts Right at Your Doorstep
          </h1>
          <p className="  lg:text-[18px]/[23px] text-[16px]/5 text-white wrap-break-word ">
            Our plumbers are the most recognized professionals globally because
            we’re committed to excellent service, and nothing wears on
            homeowners like the idea of handling plumbing problems.
          </p>

          <div className="lg:flex-row flex items-center md:justify-center  md:flex-row flex-col lg:justify-start gap-y-3  md:text-[18px]/[23px]">
            <button className="bg-[#2196F3] text-white rounded-sm mx-2 px-10 py-5  text-[18px]/[23px]  w-69.75 h-15">
              Request a Job Estimate
            </button>
            <button className="border-2 border-[#2196F3] text-white  text-[18px]/[23px]  rounded-sm mx-2 px-10 py-5   w-50 h-15  ">
             Pricing Plans
            </button>
          </div>
        </div>
      </div>

      <img
        src={plumber}
        alt=""
        className="absolute right-4 sm:right-10 z-10 lg:h-[75%]  lg:bottom-0 lg:right-5 h-[50%] bottom-0 md:h-[60%] md:right-50 "
      />
    </div>
  );
};

export default Body;
