import { useEffect, useState } from "react"

/*export default function Hero(){

    const[mousePos,setMousePos] = useState({x:0, y:0});

    useEffect(()=>{
        
        function handleMouseMove(e){
            setMousePos({x:e.clientX,y:e.clientY});
            console.log(e.clientX, e.clientY);
        }
        
        window.addEventListener("mousemove",handleMouseMove);
        
        return ()=> window.removeEventListener("mousemove",handleMouseMove);

    },[]);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="absolute inset-0"
            style={{
                background:`radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59,130,246,0.15), transparent 30%)`
            }}
            >
            </div>

            <div></div>
            <div></div>
            
            <div>
                <div>
                    <div>
                        {// ide header}
                        <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-md"></div>
                    </div>
                </div>
            </div>


        </section>
    )

}
*/
export default function Hero(){

    const[mousePos,setMousePos] = useState({x:0,y:0});

    useEffect(()=>{
        
        function handleMouseMove(e){
            setMousePos({x:e.clientX, y:e.clientY});            
        }
        
        window.addEventListener("mousemove",handleMouseMove);

        return () => window.removeEventListener("mousemove",handleMouseMove);

    },[]);

    return (

        <section className="relative min-h-screen flex justify-center
        items-center px-6 sm:px-8 pt:16 sm:pt-20 overflow-hidden">
            
            <div className="absolute inset-0"
            style={{
                background:`radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59,130,246,0.2), transparent 20%)`
            }}>
            </div>
            
            <div className="absolute top-20 right-4 sm:left-10 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 left-4 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-cyan-500/10 rounded-3xl animate-pulse delay-300"></div>
            
            <div>
                <div>
                    <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden h-[288px] sm:w-[350px] lg:h-[450px] border border-white/5">

                    </div>
                </div>
            </div>


        </section>

    )

}