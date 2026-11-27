import { useCallback, useState } from "react"
import { LoadingScreen } from "./components/LoadingScreen"
import "./index.css"
import Navbar from "./components/Navbar";
export default function App(){

  const [isLoaded,setIsLoaded] = useState(false);

  return (
  
    <div>
      {!isLoaded && <LoadingScreen onComplete={()=>setIsLoaded(true)}/>}{" "}
      {/*<div className={`min-h-screen transition-opacity duration-700 ${isLoaded ?"opacity-100":"opacity-0"} bg-black text-gray-100`}>
        <Navbar />        
      </div>*/}
      <div className={`min-h-screen transition-opacity duration-1000 ${isLoaded? "opacity-100":"opacity-0"} text-gray-100 bg-black`}>
        <Navbar/>
        <div className="h-screen flex items-center justify-center ">
            <h1 className="p-4 bg-black/20 font-bold text-4xl shadow-md border border-white/10 h-40 w-80 hover rounded-xl hover:scale-105 hover:shadow[0_2px_8px_rgba(248,113,113,0.8)] hover:border-blue-400 transition-all duration-300">
                Rishikesh
            </h1>
        </div>
      </div>
    </div>
 
  )

}