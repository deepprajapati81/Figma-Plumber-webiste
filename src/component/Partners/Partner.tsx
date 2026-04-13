import { AssetsContainer } from "../../assets/assets";
import Image from "./Image";
const Partner = () => {
  const {
    partner1,
    partner2,
    partner3,
    partner4,
    partner5,
    partner6,
    partner7,
    partner8,
  } = AssetsContainer();
  return (
    <div className="md:flex-row justify-center w-full md:gap-x-10 items-center flex flex-col">

      <div className="flex md:flex-col   flex-row  md:gap-y-4 gap-x-5 gap-y-15">
        <Image src={partner1}  />
        <Image src={partner2}  />
      </div>
      <div className="flex md:flex-col  flex-row md:gap-y-5  gap-x-5  gap-y-15">
        <Image src={partner3}  />
        <Image src={partner4}  />
      </div>
      <div className="flex md:flex-col  flex-row md:gap-y-5  gap-x-5  gap-y-15">
        <Image src={partner5}  />
        <Image src={partner6}  />
      </div>
      <div className="flex md:flex-col  flex-row md:gap-y-5  gap-x-5  gap-y-15">
        <Image src={partner7}  />
        <Image src={partner8}  />
      </div>
    </div>
  );
};

export default Partner;
