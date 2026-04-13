import ServiceCard from "./ServiceCard"
import Title from "./Title"

const ServiceComponent = () => {
  return (
    <div className="w-full min-h-screen">
        <Title />
     <div className=" flex flex-col">
         <ServiceCard />
     </div>
    </div>
  )
}

export default ServiceComponent