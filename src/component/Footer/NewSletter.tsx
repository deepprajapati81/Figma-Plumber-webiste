
const NewSletter = () => {
  return (
   <div className="text-[#F4F8FF] flex flex-col justify-start gap-y-3.5 lg:w-[25%] w-full   ">
                <h2 className="font-semibold text-[32px]/10">Newsletter</h2>
                <p className="text-[14px]/4.5">Get the latest tips and tricks, updates, offers and discount right into your mailbox.</p>
                <input type="text" placeholder="Your Email"  className="w-full bg-white px-4 py-3.5 text-black rounded-sm "/>
                <button className="w-full bg-blue-500 text-[16px]/5 text-[#F4F8FF] px-8 py-3.5 rounded-sm">Subscribe Now</button>
           
         </div>
  )
}

export default NewSletter