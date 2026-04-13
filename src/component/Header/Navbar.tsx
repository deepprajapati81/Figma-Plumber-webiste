
import Section1 from "./Section1";
import Section2 from "./Section2";
import {useState ,createContext} from 'react'
import Sidebar from "./Sidebar";
type NavContextType = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
export const NavContext  = createContext<NavContextType |null >(null);
export const Navbar = () => {
    const [isOpen,setIsOpen] = useState<boolean>(false);
  return (
    <div className="sticky top-0 z-20 min-w-screen bg-white">
    <NavContext.Provider value={{isOpen,setIsOpen}} >
      <Section1 />
      <Section2 />
      <Sidebar />
    </NavContext.Provider>

    </div>
  );
};
