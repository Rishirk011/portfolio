import { useEffect, useState } from "react"

export default function Navbar(){
    
    const [isOpen,setIsOpen] = useState(false);

    const handleOpen = () => {
        setIsOpen(false);
    }

    return <>
        <div className="w-full fixed z-50 top-0 backdrop-blur-lg bg-[rgba(10,10,10,0.5)] border-b border-white/10 shadow-md ">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <div className="font-bold font-mono text-2xl ">
                        Rishi<span className="text-red-400">Kesh K</span>
                    </div>
                    <div className="hidden md:flex space-x-2 items-center text-md md:text-xl">
                        <a href="" className="transition-colors duration-150 hover:text-blue-400">About</a>
                        <a href="" className="transition-colors duration-150 hover:text-blue-400">Projects</a>
                        <a href="" className="transition-colors duration-150 hover:text-blue-400">Skills and Education</a>
                        <a href="" className="transition-colors duration-150 hover:text-blue-400">Contact</a>
                    </div>
                    <span className="me-1 md:hidden">
                        {
                            isOpen ? <button className="text-xl cursor-pointer transition-colors duration-300 hover:text-red-400" onClick={()=>setIsOpen(!isOpen)}>&#10005;</button>:
                            <button className="text-xl hover:text-red-400 transition-colors duration-300 cursor-pointer" onClick={()=>setIsOpen(!isOpen)}>&#9776;</button>
                        }
                    </span>
                </div>
                <div className={`${isOpen?"flex flex-col mx-auto px-3 justify-around":"hidden"} md:hidden mb-4 space-y-2 border-t border-gray-800 pt-2 animate-slide-in`}>
                    <a href="" className="transition-colors duration-150 hover:text-blue-400 text-lg" onClick={handleOpen}>About</a>
                    <a href="" className="transition-colors duration-150 hover:text-blue-400 text-lg" onClick={handleOpen}>Projects</a>
                    <a href="" className="transition-colors duration-150 hover:text-blue-400 text-lg" onClick={handleOpen}>Skills and Education</a>
                    <a href="" className="transition-colors duration-150 hover:text-blue-400 text-lg" onClick={handleOpen}>Contact</a>
                </div>
            </div>
        </div>
    </>

}