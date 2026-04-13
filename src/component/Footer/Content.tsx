import Contact from "./Contact"
import Navigation from "./Navigation"
import Template from "./Template"
import NewSletter from './NewSletter'
import SocialMedia from "./SocialMedia"


const Content = () => {
  return (
    <div>
<div className=" flex-col gap-y-9 hidden lg:flex">
      <div className="flex justify-between ">
   
        <Contact />
        <Navigation />
        <Template />
        <NewSletter />
        
    </div>
    <div>
      <SocialMedia />
    </div>
</div>
<div className=" flex-col gap-y-10 lg:hidden flex">
      <div className="flex flex-col gap-y-5 ">
   
        <NewSletter />
        <Contact />
         <div>
      <SocialMedia />
    </div>
        <Navigation />
        <Template />
        
    </div>
</div>
    </div>

  )
}

export default Content