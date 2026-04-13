import { AssetsContainer } from "../../assets/assets";


const About = () => {
  let { About, AboutBG, Check,UpRightArrow } = AssetsContainer();
  return (
    <div className="flex w-full min-h-screen justify-center  lg:py-25 lg:px-16 md:py-20 md:px-9 py-15 px-5 ">

      <div className="lg:flex xl:flex 2xl:flex justify-center items-center lg:w-full md:w-full  md:h-screen w-[75%]  xl:w-full  ">
        <div className="relative lg:w-full h-[40%] lg:flex  xl:flex 2xl:flex md:w-[75%]  ">

          <div className="relative object-cover mr-3 lg:w-[40%] md:w-[50%] xl:w-[37%] 2xl:w-[25%]">
            <img src={AboutBG} alt="" className="absoulte inset-0 w-full " />
            <img
              src={About}
              alt=""
              className=" absolute -top-3 -left-3 z-10 object-cover"
            />
          </div>
          <div className="flex  flex-col gap-y-8 lg:gap-y-0 xl:gap-y-10  lg:w-[70%] md:w-full mt-2 lg:mt-0 ">
            <h1 className="text-[#00296C] font-bold text-[40px]/12 align-text-top hidden md:block">
              Taking regular plumbing care will save you time and money
            </h1 >

            <h2 className="text-[#00296C] font-bold text-[18px]/4.5 align-text-top lg:hidden md:hidden"> Taking regular plumbing care will save you time and money</h2>

            <p className="text-[#00296C]  wrap-break-word ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco
            </p>
            <div className="py-4 ">
              <p className="flex  mt-2 text-[#00296C] font-semibold ">
                <span className="mx-2 ">
                  <img src={Check} alt="" />
                </span>{" "}
                Praesent Sodales Orci
              </p>

              <p className="flex mt-2 text-[#00296C] font-semibold">
                <span className="mx-2">
                  <img src={Check} alt="" />
                </span>
                Curabitur Dignissim
              </p>
              <p className="flex mt-2 text-[#00296C] font-semibold">
                <span className="mx-2">
                  <img src={Check} alt="" />
                </span>
                Nulla Condimentum
              </p>
            </div>
            <div>
              <button  className="bg-[#2196F3] text-white rounded-sm gap-2.5 py-5 px-7 "><span className=" flex mx-2">More About Us <img src={UpRightArrow} alt="" className="mx-2"/></span></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
