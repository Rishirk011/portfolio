import { useState } from "react"
import { LoadingScreen } from "./components/LoadingScreen"
import "./index.css"
export default function App(){

  const [isLoaded,setIsLoaded] = useState(false);
  return (
  
    <div>
      {! isLoaded && <LoadingScreen onComplete={()=>setIsLoaded(true)}/>}
    </div>
 
  )

}