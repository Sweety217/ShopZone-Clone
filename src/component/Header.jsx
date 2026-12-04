import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
    <header className="sticky  flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8 top-0 z-50 border-b  border-slate-200 bg-white/80 h-20 backdrop-blur-md">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-lg font-bold text-white">
            S
          </span>
          <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-slate-900">
            Shop<span className="text-indigo-600">Zone</span>
          </span>
        </Link>

        <nav>
       <ul className="hidden sm:flex gap-8 items-center text-lg font-medium">
        <li>
        <NavLink to="/" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>Home</NavLink>
        </li>
        <li>
        <NavLink to="/about" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>About</NavLink>
        </li>
         <li>
         <NavLink to="/products" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>Products</NavLink>
        </li>
        <li>
        <NavLink to="/services" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>Services</NavLink>
        </li>
       
       </ul>
    </nav>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 sm:hidden"
          aria-label="Toggle menu"
        >
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      {open && (
        <nav className="fixed left-0 top-20 w-full h-[calc(100vh-5rem)] bg-[#fdf6ea] z-50 sm:hidden">
       <ul className="flex flex-col justify-center items-center py-6 gap-5">
        <li>
        <NavLink to="/" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>Home</NavLink>
        </li>
        <li>
        <NavLink to="/about" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>About</NavLink>
        </li>
         <li>
         <NavLink to="/products" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>Products</NavLink>
        </li>
        <li>
        <NavLink to="/services" className={({isActive})=> isActive ? "text-slate-900 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600 transition duration-300"}>Services</NavLink>
        </li>
       
       </ul>
        </nav>
      )}
    </header>
     </>
  );
}

export default Header;
   