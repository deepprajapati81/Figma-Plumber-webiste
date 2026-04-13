import { AssetsContainer } from "../../assets/assets";
const Emergency = () => {
  const { Location2, Time, phone, Gmail } = AssetsContainer();
  return (
    <div className="lg:flex lg:flex-row justify-between hidden md:grid md:grid-cols-2 flex-wraps gap-x-5 md:gap-y-3 md:gap-x-2 lg:gap-x-5 ">

      <div className="flex flex-col gap-y-2.5 px-5 py-10 text-[#F4F8FF] bg-[#0045B4] w-[20%] md:w-full">
        <img src={Location2} alt="" className="w-5 h-8" />
        <h1 className="text-2xl">Head Office</h1>
        <h5 className=" text-[18px]/5.5">
          3249 Henery Street, Wichita,
          <br /> Kansas ,<br />
          67204
        </h5>
      </div>
      <div className="flex flex-col gap-y-2.5 px-5 py-10 text-[#F4F8FF] bg-[#2196F3] w-[20%] md:w-full">
        <img src={Time} alt="" className="w-7 h-8" />
        <h1 className="text-2xl">WORKING HOURS</h1>
        <h5 className=" text-[18px]/5.5">
          Mon-Sat 7AM-5PM
          <br />
          Sat 9AM-3PM
        </h5>
      </div>
      <div className="flex flex-col gap-y-2.5 px-5 py-10 text-[#F4F8FF] bg-[#2196F3] w-[20%] md:w-full">
        <img src={phone} alt="" className="w-7 h-8" />
        <h1 className="text-2xl">OFFICE PHONE</h1>
        <h5 className=" text-[18px]/5.5">+ 1 555 9345 677</h5>
        <h5 className=" text-[18px]/5.5">+ 1 555 9345 677</h5>
        <h1 className=" text-[18px]/5.5">Emergency 24/7 Hotline</h1>
        <h5 className=" text-[18px]/5.5">+ 1 555 9345 677</h5>
      </div>
      <div className="flex flex-col gap-y-2.5 px-5 py-10 text-[#F4F8FF] bg-[#2196F3] w-[20%] md:w-full text-[18px]/5.5  ">
        <img src={Gmail} alt="" className="w-7 h-8" />
        <h1 className="text-2xl">EMAIL</h1>
        <h5 className=" text-[18px]/5.5">office@bold-themes.com</h5>
        <h5 className=" text-[18px]/5.5">support@bold-themes.com</h5>
      </div>
    </div>
  );
};

export default Emergency;
