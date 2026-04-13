import { AssetsContainer } from "../../assets/assets";

const Section1 = () => {
     let {
       
        Gmail,
        phone,
        Instagram,
        Facebook,
        Whatsapp,
        Twitter,
      } = AssetsContainer();
       
  return (
  <div className="bg-black text-white p-2 hidden lg:block  md:block ">
        <div className=" flex justify-between gap-auto items-center ">
          <div>
            <p className="text-[12px]/[15px]">Working Time:Thus 9:00 AM - 5:00 PM </p>
          </div>
          <div className="flex justify-between ">
            <p className="flex items-center  mx-2 justify-center text-[12px]/[15px]">
              <span className="mx-2">
                <img src={Gmail} alt="" />
              </span>
              info@template.com
            </p>
            <p className="flex items-center mx-2 justify-center text-[12px]/[15px]">
              {" "}
              <span className="mx-2">
                <img src={phone} alt="" />
              </span>
              + (100) 234-5678
            </p>
          </div>
          <div className="flex  ">
            <img src={Facebook} alt="facebook"  className="mx-1" />
            <img src={Instagram} alt="instagram"  className="mx-1" />
            <img src={Twitter} alt="twitter"  className="mx-1" />
            <img src={Whatsapp} alt="whatsapp"  className="mx-1" />
          </div>
        </div>
      </div>
  )
}

export default Section1