import { AssetsContainer } from "../../assets/assets";
import { customer } from "./customer";

const Reviewcard = () => {
  const { Review } = AssetsContainer();
  return (
    <div className="w-full  ">
        <div className=" flex flex-col justify-center md:gap-x-8 sm:flex-row  md:flex-wrap  gap-y-3 lg:gap-y-0 ">
      {customer.map((c) => (
        <div className="pt-10 px-6 pb-8 bg-[#F4F8FF] lg:w-[30%] xl:w-[20%]  md:w-[40%] w-full border-b-[6px] border-b-[#2196F3] flex flex-col gap-y-5">
          <div className="flex flex-col gap-y-5">
            <img src={Review} alt="" className="w-33  h-5" />
            <p className=" text-[#00296C]  text-[16px]/5">
              Lorem ipsum dolor sit amet consectetur. Pretium malesuada pulvinar
              sed feugiat sem est nisl pharetra. Facilisis ridiculus amet
              commodo aliquet a phasellus malesuada. Ac id quam mattis neque.
              Urna tellus ut maecenas interdum. Euismod egestas scelerisque.
            </p>
          </div>
          <div className="flex justify-start items-center gap-x-4 w-full  ">
            <img src={c.image} alt="customer"  className="w-15 h-15"/>
            <div className="flex flex-col gap-y-2 ">
              <h4 className=" text-[#00296C] font-bold text-[20px]/7">{c.name}</h4>
              <p className=" text-[#00296C] text-[16px]/5"> {c.position}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
};

export default Reviewcard;
