import { AssetsContainer } from "../../assets/assets"

const {Work1,Work2,Work3,Work4,Work5,Work6} = AssetsContainer(); 
 const images = [Work1,Work2,Work3,Work4,Work5,Work6]
const Smaple = () => {
  return (
 <div className="flex flex-wrap ">
  <div className="flex justify-center max-w-7xl  flex-wrap">
     {images.map((i, index) => (
    <div key={index} className=" w-full sm:w-[50%] md:w-[30%] lg:w-[27%]">
      <img src={i} className="w-full lg:h-114 md:[956px] h-114 object-cover rounded-sm p-2" />
    </div>
  ))}
  </div>
 
</div>


  )
}

export default Smaple