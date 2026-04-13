import { Providedservices } from "./service";
import { AssetsContainer } from "../../assets/assets";
const ServiceCard = () => {
  let { vector } = AssetsContainer();
  return (
    <div className="w-full flex justify-center items-center">
      <div className="lg:max-w-7xl flex justify-center gap-y-5   md:gap-x-6  items-center flex-wrap w-[90%]">
        {Providedservices.map((service) => (
          <ul className="lg:w-[30%] border-b-[#9BC1FF] rounded-sm    w-full md:w-[40%] xl:w-95 2xl:w-[30%]   ">
            <li className={`${service.isSelected === true ? "bg-[#2196F3]" : " bg-[#F4F8FF]"}`}>
              <img
                src={service.image}
                alt="image"
                className="object-cover rounded-t-sm"
              />
            </li>
            <li>
              <div className={`flex flex-col p-5 ${service.isSelected === true ? "bg-[#2196F3]" : " bg-[#F4F8FF]"} gap-y-5`}>
                <img src={service.logo} alt="logo" className="w-10 h-10" />
                <h4 className="font-bold text-[#11141B] text-[20px]/6">{service.name}</h4>
                <p className=" text-[#00296C] text-[14px]/4.5">{service.content}</p>
                <p className="flex items-center  text-[#00296C] font-bold ">
                  Learn More{" "}
                  <span className="mx-2">
                    <img src={vector} alt="arrow" />
                  </span>{" "}
                </p>
              </div>
              <hr className="border-2 border-[#9BC1FF] rounded-b-sm" />
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
};

export default ServiceCard;
