import { AssetsContainer } from "../../assets/assets";
import { blogs } from "./blog";
const BlogCard = () => {
  const { calendar, Arrowup } = AssetsContainer();
  return (
    <div className="flex justify-center w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full  px-4  ">
        {blogs.map((blog) => (
          <div
            key={blog.title}
            className="
          flex flex-col md:flex-row
          rounded-sm bg-white gap-4
          overflow-hidden "
          >
            <div className=" relative h-56 md:h-auto w-full md:w-1/2">
              <img
                src={blog.image}
                alt=""
                className="w-full h-full object-cover absolute inset-0 "
              />
              <button className="bg-[#2196F3] px-3 py-2 text-[12px]/3.5 text-white absolute left-0 bottom-0">TIPS & TRICKS</button>
            </div>

            <div className="flex flex-col gap-y-4 p-5 md:w-1/2 ">
              <h4 className="font-semibold text-[#2196F3] text-[20px]/6  ">{blog.title}</h4>

              <p className="text-[#2196F3] font-semibold flex gap-x-1 items-center text-[14px]/4.5">
                <img src={calendar} alt="" />
                {blog.date}
              </p>

              <p className="text-[#2196F3] text-[14px]/4.5">{blog.disciption}</p>

              <button className="text-[#2196F3] font-bold items-center flex text-[14px]/4.5  gap-x-2.5">
                Read More
                <img src={Arrowup} alt="" className="h-3 w-3 " />
              </button>
            </div>
          </div>
        ))}
      </div>
     
    </div>
  );
};

export default BlogCard;
