import { AssetsContainer } from "../../assets/assets";
const SocialMedia = () => {
    const {Facebook,Twitter,Instagram,Whatsapp} = AssetsContainer();
  return (
    <div className="flex gap-x-7.25 w-[15%] justify-between items-center">
      <img src={Facebook} alt="" className="w-8 h-8"/>
      <img src={Twitter} alt="" className="w-8 h-8" />
      <img src={Instagram} alt="" className="w-8 h-8"/>
      <img src={Whatsapp} alt="" className="w-8 h-8"/>
    </div>
  );
};

export default SocialMedia;
