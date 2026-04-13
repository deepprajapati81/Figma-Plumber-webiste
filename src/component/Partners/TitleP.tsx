import { AssetsContainer } from "../../assets/assets";
const Title = () => {
         const { vector } = AssetsContainer();
  return (
       <div className="flex flex-col gap-5  wrap-break-word ">
        <h5 className="text-[#2196F3] flex text-start items-center font-semibold text-[20px]/6 p-2.5 gap-x-2.5">
        Worked With{" "}
          <span>
            <img src={vector} alt="vector"  />
          </span>
        </h5>
        <h1 className="text-[#00296C] text-[40px]/12   font-bold  ">Our Partners</h1>
       
      </div>
  )
}

export default Title