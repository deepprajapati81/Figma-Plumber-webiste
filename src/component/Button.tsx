import {  type ReactNode } from "react"




const Button = ({children}:{children:ReactNode}) => {
  return (
 
        <button className="bg-[#2196F3] text-white rounded-sm border border-[#000E24] px-8 py-3.5 " >{children}</button>    
  )
}

export default Button