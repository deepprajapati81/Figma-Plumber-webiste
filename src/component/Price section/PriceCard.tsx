import { plans } from "./plans";
import { AssetsContainer } from "../../assets/assets";

const PriceCard = () => {
  const { Check } = AssetsContainer();
  return (
    <div className="flex flex-wrap justify-center items-center w-full    ">
      {plans.map((plan) => (
        <div className="px-5 pt-5 lg:pb-10 md:gap-y-5 gap-y-10 h-[50%] rounded-sm md:w-[90%] lg:w-[30%]  ">
          {plan.name === "Commercial Plumbing" ? (
            <hr className=" border-2 border-[#2196F3] rounded-t-sm" />
          ) : (
            <hr className="hidden" />
          )}
          <div className=" bg-white flex flex-col p-4 ">
            <h4 className="text-[#00296C] font-bold text-2xl">{plan.name}</h4>
            <div className="flex items-center mt-4">
              <h1 className="text-2xl font-bold text-[#2196F3]">{plan.price}</h1>
              <span className="text-[#00296C] font-bold"> /month</span>
            </div>

            <ul className="my-2 py-6 space-y-3">
              {plan.services.map((service) => (
                <li className="flex text-[#00296C]">
                  <span className="mx-2">
                    <img src={Check} alt="check image" />
                  </span>
                  {service}
                </li>
              ))}
            </ul>
            <button className="border-2 border-[#2196F3]  w-[60%] sm:[30%] md:w-[30%] lg:w-[60%] xl:w-[40%] 2xl:w-[20%] rounded-sm text-[#00296C] px-2 py-3">
              Get Started
            </button>
          </div>
          {plan.name === "Commercial Plumbing" ? (
            <hr className=" border-2 border-[#2196F3]" />
          ) : (
            <hr className="hidden" />
          )}
        </div>
      ))}
    </div>
  );
};

export default PriceCard;
