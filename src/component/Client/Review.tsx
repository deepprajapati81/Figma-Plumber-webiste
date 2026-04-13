
import { AssetsContainer } from "../../assets/assets";
import Reviewcard from "./Reviewcard";

const Review = () => {
      const { vector } = AssetsContainer();
  return (
    <div className="lg:px-16 lg:py-25 md:gap-y-15 gap-y-10 md:px-8 md:py-16 py-16 px-5 flex flex-col ">
           <div className="flex flex-col gap-y-5 justify-center items-center text-center  wrap-break-word ">
        <h5  className="text-[#2196F3] flex items-center justify-center font-semibold text-[20px]/6  gap-x-2.5">
         Customer Testimonial{" "}
          <span>
            <img src={vector} alt="vector"  />
          </span>
        </h5>
        <h1 className="text-[#00296C] md:text-[40px]/12 font-bold  text-[32px]/10  ">Our Partner & Customer Give 
The Best Review For Us</h1>
       
      </div>

      <div>
        <Reviewcard />
      </div>
    </div>
  )
}

export default Review