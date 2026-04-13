import Content from "./Content"
import Headline from "./Headline"
import Emergency from "./Emergency"

const Footer = () => {
  return (
    <div className="w-full min-h-full ">
 <div className="bg-black  md:pt-25 px-5 md:px-16 pb-5 gap-y-10 flex  pt-20  flex-col">
         <Emergency />
        <Headline />
        <div className="bg-[#323B50] h-1 "></div>
        <Content />
         <div className="bg-[#323B50] h-1"></div>
         <div className="text-[#F4F8FF] md:justify-between text-[12px]/3.5 items-center md:flex-row flex-col flex gap-3 justify-center text-center md:text-start">
          <p >© Copyright 2025 by Housefix. Designed & Developed by Hexwaave. Powered by Webflow</p>
          <div className="flex gap-x-4">
            <p>Privacy & Police</p>
            <p>Terms & Conditions</p>
          </div>
         </div>
    </div>

    </div>
   
  )
}

export default Footer