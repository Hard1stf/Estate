import { useEffect, useState } from "react";

const Navbar = () => {

  const [scroll, setScroll] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false); 

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    }

    window.addEventListener('scroll', handleScroll, {passive: true});

    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  return (
    <>
      {/* desktop menu */}
      <nav className={`fixed z-50 flex items-center justify-between left-1/2 -translate-x-1/2 transition-all duration-500 p-4 ${scroll ? "lg:w-5xl w-[calc(100vw-14px)] bg-white/60 backdrop-blur-2xl rounded-full mt-4 pl-6 shadow" : "md:px-16 lg:px-24 xl:px-32 w-full"}`}>
        <a href="#">
          <img src="/lotus-logo-horizontal.svg" alt="logo" className={`transition-all duration-500 ${scroll ? "invert opacity-80" : ""}`}/>
        </a>

        <div className="hidden md:flex items-center gap-6 md:gap-10 text-sm">
          <a href="#" className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:white/90"} `}>Home</a>
          <a href="#portfolio" className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:white/90"} `}>Portfolio</a>
          <a href="#services" className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:white/90"} `}>Services</a>
          <a href="#contact" className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-white hover:white/90"} `}>Contact</a>
        </div>

        <button className={`hidden md:block px-6 py-2.5 rounded-md text-sm font-medium cursor-pointer transition-all duration-500 ${scroll ? "bg-zinc-900 text-white hover:bg-zinc-800 rounded-full" : "bg-zinc-50 text-zinc-800 hover:bg-zinc-200"}`}>
          Get Started
        </button>

        <button onClick={() => setMobileOpen(true)} className={`md:hidden p-1 rounded-md aspect-square font-medium transition-all duration-500 ${scroll ? "text-zinc-800" : "text-white"}`}>
          <img src="/lotus-emblem.svg" width="40" height="44" alt="mobile-menu" className="cursor-pointer" />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`${mobileOpen ? "max-md:w-full" : "max-md:w-0"} md:hidden max-md:fixed max-md:top-0 max-md:z-50 max-md:left-0 max-md:transition-all max-md:duration-300 max-md:overflow-hidden max-md:h-full max-md:bg-white/5 max-md:backdrop-blur-2xl max-md:flex-col max-md:justify-center flex items-center gap-6 md:gap-10 text-sm`}>
        <a href="#" onClick={() => setMobileOpen(false)} className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-whiter hover:text-white/90"}`}>Home</a>
        <a href="#portfolio" onClick={() => setMobileOpen(false)} className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-whiter hover:text-white/90"}`}>Portfolio</a>
        <a href="#services" onClick={() => setMobileOpen(false)} className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-whiter hover:text-white/90"}`}>Services</a>
        <a href="#contact" onClick={() => setMobileOpen(false)} className={`transition-colors duration-500 ${scroll ? "text-zinc-800 hover:text-zinc-600" : "text-whiter hover:text-white/90"}`}>Contact</a>

        <button onClick={() => setMobileOpen(false)} className="md:hidden bg-white text-zinc-800 p-2 rounded-md aspect-square font-medium transition cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" /><path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </>
  );
};

export default Navbar;
