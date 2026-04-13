// import { useState } from "react";
import Button from "../Button";
import { useContext } from "react";
import { AssetsContainer } from "../../assets/assets";
import { NavContext } from "./Navbar";
function Section2() {
  const data = useContext(NavContext);
  //  const [isOpen, setIsOpen] = useState(false);
  let { Logo, Hamburger, DownArrow } = AssetsContainer();
  return (

     <div className="flex justify-between items-center bg-white gap-x-2.5 p-4 lg:px-16 lg:py-4">
        <div>
          <img src={Logo} />
        </div>
        <div className="lg:flex justify-between  items-center hidden ">
          <div className="flex justify-between  ">
            <p className="flex items-center text-[#2196F3] text-[14px]/[18px]  font-semibold">
              Home{" "}
              <span className="mx-2">
                <img src={DownArrow} alt="down-Arrow" />
              </span>
            </p>
            <p className="flex items-center text-[14px]/[18px text-[#000E24]  font-semibold">
              Blog
              <span className="mx-2">
                <img src={DownArrow} alt="down-Arrow" />
              </span>
            </p>
            <p className="flex items-center text-[14px]/[18px] text-[#000E24]  font-semibold">
              Pages{" "}
              <span className="mx-2">
                <img src={DownArrow} alt="down-Arrow" />
              </span>
            </p>
            <p className="flex items-center text-[14px]/[18px] text-[#000E24] font-semibold">
              Contact Us
              <span className="mx-2">
                <img src={DownArrow} alt="down-Arrow" />
              </span>
            </p>
          </div>
          <div className="ml-1">
            {" "}
            <Button >Schedule a Call</Button>
          </div>
        </div>
        <div className="lg:hidden flex">
          <img src={Hamburger} alt=""  onClick={()=>data?.setIsOpen(true)}/>
        </div>
      </div>
  );
}

export default Section2;
