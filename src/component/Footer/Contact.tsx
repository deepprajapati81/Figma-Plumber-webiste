import { AssetsContainer } from "../../assets/assets"

const Contact = () => {
    const {ContactEmail,Location,whitePhone,Group} =AssetsContainer();
  return (
    <div className="text-[#F4F8FF] flex flex-col justify-start gap-y-2 lg:w-[20%] w-[75%]  ">
        <h5 className="font-bold text-[24px]/7.5">Contact</h5>
        <p className="flex items-center  text-[14px]/4.5"> <img src={Location} alt=""  className="mr-2"/>3249 Henery Street, Kansas 67204</p>
        <p className="flex items-center text-[14px]/4.5"><img src={ContactEmail} alt=""  className="mr-2"/>info@template.com</p>
        <p className="flex items-center text-[14px]/4.5"><img src={whitePhone} alt=""  className="mr-2"/>+ (100) 234-5678</p>
        <h4 className="text-[18px]/[23px] font-semibold">Emergency 24/7 Service</h4>
        <h2 className="flex items-center font-bold text-[18px]/[23px]"><img src={Group} alt="" className="mr-2" />+1-800-777-584</h2>
    </div>
  )
}

export default Contact