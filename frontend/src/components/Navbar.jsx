
export default function Navbar(){
    
    return <>
        <div className="w-full fixed z-50 top-0 backdrop-blur-lg bg-[rgba(10,10,10,0.5)] border-b border-white/10 shadow-md ">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <div className="font-bold font-mono text-2xl ">
                        Rishi<span className="text-red-400">Kesh K</span>
                    </div>
                    <div className="sm:hidden md:flex space-x-2 items-center text-md ">
                        <a href="">About</a>
                        <a href="">Projects</a>
                        <a href="">Skills and Education</a>
                        <a href="">Contact</a>
                    </div>
                </div>
            </div>
        </div>
    </>

}