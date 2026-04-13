import BlogCard from "./BlogCard"
import BlogTitle from "./BlogTitle"
import { AssetsContainer } from "../../assets/assets";

const BlogSection = () => {
    const {  UpRightArrow } = AssetsContainer();
  return (
    <div className="w-full min-h-screen bg-blue-50  md:px-16 md:py-25 px-5 py-15" >
      <div className="flex flex-col gap-y-10">
  <div className=" flex ">

        <BlogTitle />
        </div>
        <div className="w-full">
            <BlogCard />
        </div>
         <div className="items-center justify-center flex ">
              <button ><span className=" flex px-10 py-5 text-white text-[18px]/5.5 bg-[#2196F3] rounded-sm ">See More Blogs <img src={UpRightArrow} alt="" className="mx-2"/></span></button>
            </div>
         <div>
            
     </div>
      </div>
    </div>
  )
}

export default BlogSection