import { useContext } from "react";
import { NavContext } from "./Navbar";

const Sidebar = () => {
  const data = useContext(NavContext);

  if (!data) return null; 

  const { isOpen, setIsOpen } = data;

  return (
    <>
     
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300
        ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setIsOpen(false)}
      />

      
      <div
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-lg
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-end p-4">
          <button
            className="text-2xl"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-6 px-6 text-lg">
          <a href="/">Home</a>
          <a href="/blog">Blog</a>
          <a href="/pages">Pages</a>
          <a href="/contact">Contact Us</a>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
