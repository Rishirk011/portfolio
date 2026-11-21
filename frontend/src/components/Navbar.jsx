import { Menu, X } from "lucide-react";
import { useState } from "react";
/*
export default function Navbar(){

    const [mobileMenuIsOpen,setMobileMenuIsOpen] = useState(false);

    return (
        <nav className="bg-slate-900 w-full fixed top-0 z-50 duration-300 backdrop-blur-md">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl"> {
                //max-w-6xl varum
                //max -w 6xl illa naalum work aagudhu?
                //yen mx-auto?
                //yen nav la position, yen rendu div orey div la panlame second laye namma mx auto max-w-6xl nu vekkalaam?
                }
                <div className="flex justify-between items-center h-14 sm:h-16 md:h-18">
                    
                    <div className="flex items-center space-x-1 group cursor-pointer">
                        <div>
                            <img src="/logo.png" alt="Codeflow" className="w-6 h-6 sm:w-8 sm:h-8"/>
                        </div>
                        <span className="text-lg md:text-xl font-medium">
                            <span className="text-white">Code</span>
                            <span className="text-blue-500">Flow</span>
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-6 lg:space-x-8 text-lg md:text-xl font-medium">
                        <a href="#features" className="text-gray-300 hover:text-white text-sm md:text-lg">Features</a>
                        <a href="#testimonies" className="text-gray-300 hover:text-white text-sm md:text-lg">Testimonies</a>
                        <a href="#pricing" className="text-gray-300 hover:text-white text-sm md:text-lg">Pricing</a>
                        <a href="#contact" className="text-gray-300 hover:text-white text-sm md:text-lg">Contact</a>
                    </div>

                    <button className="md:hidden cursor-pointer" onClick={()=>setMobileMenuIsOpen((prev)=>!prev)}>
                        { 
                            mobileMenuIsOpen ? ( <X className="w-5 h-5 sm:w-6 sm:h-6"/> ): 
                            ( <Menu className="w-5 h-5 sm:w-6 sm:h-6"/> )
                        }
                    </button>

                </div>
                  {mobileMenuIsOpen && (
                        
                        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-300">
                            <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
                                <a href="#features" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setMobileMenuIsOpen(false)}>
                                    features
                                </a>
                                <a href="#testimonies" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setMobileMenuIsOpen(false)}>
                                    Testimonies
                                </a>
                                <a href="#pricing" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setMobileMenuIsOpen(false)}>
                                    Features
                                </a>
                                <a href="#contact" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setMobileMenuIsOpen(false)}>
                                    Contact
                                </a>
                            </div>
                        </div>

                    )}
            </div>
            
        </nav>
    )

}

*/
export default function Navbar(){

    const[toggle,setToggle] = useState(false);

    return (
        
        <nav className="w-full bg-slate-900 fixed top-0 z-50">
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between space-x-1 h-14 md:h-16 lg:h-18">
                    <div className="flex items-center space-x-1 group cursor-pointer">
                        <div>
                            <img src="/rishi.png" alt="" className="w-6 h-6"/>
                        </div>
                        <span className="text-lg md:text-xl lg:text-2xl">
                            <span className="text-white text-lg md:text-2xl">Rishi</span>
                            <span className="text-blue-300 text-lg md:text-2xl">Kesh</span>                        
                        </span>
                    </div>
                    <div className="hidden md:flex items-center space-x-6 text-lg md:text-xl lg:text-2xl text-gray-400">
                        <a href="" className="hover:text-white">About</a>
                        <a href="" className="hover:text-white">Projects</a>
                        <a href="" className="hover:text-white">Skills</a>
                        <a href="" className="hover:text-white">Contact</a>
                    </div>
                    <button className="md:hidden cursor-pointer" onClick={()=>setToggle((prev)=>!prev)}>
                        {
                            toggle?
                            <X className="w-6 h-6 md:w-8 md:h-8"/>:
                            <Menu className="w-6 h-6 md:w-8 md:h-8"/>
                        }
                    </button>
                </div>
                    {
                        toggle && (
                            <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-white/50 animate-in slide-in-from-top duration-300">
                                <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
                                <a href="#features" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setToggle(false)}>
                                    about
                                </a>
                                <a href="#testimonies" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setToggle(false)}>
                                    Projects
                                </a>
                                <a href="#pricing" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setToggle(false)}>
                                    skills
                                </a>
                                <a href="#contact" className="block text-gray-300 hover:text-white text-sm md:text-lg" onClick={()=>setToggle(false)}>
                                    Contact
                                </a>
                                </div>
                            </div>
                        )
                    }
            </div>
        </nav>

    )

}