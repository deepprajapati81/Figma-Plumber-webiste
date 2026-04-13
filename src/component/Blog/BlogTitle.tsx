import { AssetsContainer } from "../../assets/assets";
        const { vector } = AssetsContainer();

const BlogTitle = () => {
  return (
     <div className="flex flex-col  gap-y-3  wrap-break-word  ">
        <h5 className="text-[#2196F3] flex text-start items-center font-semibold text-[20px]/6 p-2.5 gap-x-2.5">
        Our Blog{" "}
          <span>
            <img src={vector} alt="vector"  />
          </span>
        </h5>
        <h1 className="text-[#00296C] text-[40px]/12   font-bold   ">Emergency Tips & Tricks</h1>
        <p className="text-[#00296C]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus semper placerat metus.</p>
       
      </div>
  )
}

export default BlogTitle