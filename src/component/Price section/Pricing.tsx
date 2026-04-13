import PriceHeader from "./PriceHeader"
import PriceCard from "./PriceCard"
const Pricing = () => {
  return (
    <div className=" w-full h-[75%] ">
      <div className="bg-blue-50 md:py-20 md:px-8 lg:py-25 lg:px-16 flex flex-col gap-8 px-5 py-12 ">

       < PriceHeader />
       <PriceCard />
      </div>
    </div>
  )
}

export default Pricing