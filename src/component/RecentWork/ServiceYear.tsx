import { AssetsContainer } from "../../assets/assets";

const ServiceYear = () => {
  const { year1, year3, year4,generalLogo } = AssetsContainer();
  return (
 <div className="w-full bg-[#F4F8FF] lg:py-12 lg:px-8 md:px-8 md:py-5 px-5 py-12">
  <div className="  flex flex-col justify-center gap-y-5 items-center">
    
    <h2 className="text-[#2196F3] font-bold text-center lg:text-[36px]/11 md:text-[40px]/12 text-[32px]/10">
      Providing excellent services for the last 25 years
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-x-5 gap-y-5 ">
      
   
      <div className="flex items-center  p-1 gap-x-2">
        <img src={year1} alt="" className="w-16 h-16" />
        <div>
          <h2 className="text-blue-900 font-semibold text-[32px]/10">
            1200 <span className="text-[#2196F3] font-bold">+</span>
          </h2>
          <p className="text-[#00296C] font-semibold text-[16px]/5">Happy Customers</p>
        </div>
      </div>

      
      <div className="flex items-center  p-1 gap-x-2">
        <img src={generalLogo} alt="" className="w-16 h-16" />
        <div>
          <h2 className="text-blue-900 font-semibold text-[32px]/10">
            8,714 <span className="text-[#2196F3] font-bold">+</span>
          </h2>
          <p className="text-[#00296C] font-semibold text-[16px]/5">Installed Units</p>
        </div>
      </div>

    
      <div className="flex items-center  p-1 gap-x-2">
        <img src={year3} alt="" className="w-16 h-16" />
        <div>
          <h2 className="text-blue-900 font-semibold text-[32px]/10">
            1600 <span className="text-[#2196F3] font-bold">+</span>
          </h2>
          <p className="text-[#00296C] font-semibold text-[16px]/5">Home Served</p>
        </div>
      </div>

     
      <div className="flex items-center p-1 gap-x-2">
        <img src={year4} alt="" className="w-16 h-16" />
        <div>
          <h2 className="text-blue-900 font-semibold text-[32px]/10">
            500 <span className="text-[#2196F3] font-bold">+</span>
          </h2>
          <p className="text-[#00296C] font-semibold text-[16px]/5">Professional</p>
        </div>
      </div>

    </div>
  </div>
</div>


  );
};

export default ServiceYear;
