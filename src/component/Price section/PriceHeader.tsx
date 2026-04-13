import { AssetsContainer } from "../../assets/assets"

const PriceHeader = () => {
    const {vector,SwitchOn,SwitchOff} = AssetsContainer()
  return (
    <div className="flex flex-col gap-8 justify-center items-center  text-center  wrap-break-word ">
          <h5 className="text-[#2196F3] text-[18px]/5.5 flex items-center justify-center font-semibold">Pricing Plans <span><img src={vector} alt="vector" className="mx-3"/></span></h5>
          <h1 className="text-[#00296C] md:text-[40px]/12 text-[32px]/10 font-bold  ">Affordable Pricing Plans</h1>
          <div className="flex items-center justify-center">
            <h5>Mothly</h5>
            <img src={SwitchOn} alt="" className="mx-3 hidden lg:block xl:block 2xl:block" />
            <img src={SwitchOff} alt="" className="mx-3  lg:hidden xl:hidden 2xl:hidden" />
            <h5>Yearly</h5>
          </div>
         
    </div>
  )
}

export default PriceHeader
