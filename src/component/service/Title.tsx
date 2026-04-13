import { AssetsContainer } from "../../assets/assets"


const Title = () => {
  const {vector} = AssetsContainer()
  return (
    <div className="flex flex-col gap-8 justify-center items-center mt-10 text-center  wrap-break-word p-3">
          <h5 className="text-[#2196F3] text-[18px]/5 flex items-center font-semibold">Services We Provide <span><img src={vector} alt="vector" className="mx-3"/></span></h5>
          <h1 className="text-[#00296C] text-[40px]/12 font-bold hidden md:block lg:block">The Best Plumbing Service & Maintanence</h1>
          <h2 className="text-[#00296C] text-[40px]/12 font-bold  md:hidden lg:hideen">The Best Plumbing Service & Maintanence</h2>
    </div>
  )
}

export default Title