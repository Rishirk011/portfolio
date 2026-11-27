import { useEffect, useState } from "react"
/*
export const LoadingScreen = ({onComplete}) => {
    
    const [text,setText] = useState("");
    const fullText = "<RishiKesh K/>"

    useEffect(()=>{
        let index = 0;
        const interval = setInterval(()=>{
            setText(fullText.substring(0,index));
            index++;
            if(index > fullText.length){
                clearInterval(interval);
                setTimeout(()=>{
                    onComplete();
                },1000);
            }
        },100);

        return ()=> clearInterval(interval);

    },[onComplete])

    return (
        <div className="fixed inset-0 bg-black text-grey-100 flex flex-col items-center justify-center">
            
            <div className="mb-4 text-4xl font-mono font-bold">{text}
                <span className="animate-blink ml-1">|</span>
            </div>

            {
                //progress bar
            }
            <div className="w-[200px] h-[2px] bg-gray-800 rounded relative overflow-hidden">
                <div className="w-[40%] h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-loading-bar"></div>
            </div>

        </div>
    )

}
*/
export function LoadingScreen({onComplete}){

    const [text,setText] = useState("");
    const fullText = "<RishiKesh K/>";
    useEffect(()=>{
        
        let index = 0;
        
        const interval = setInterval(()=>{
        
            if(index > fullText.length){
                clearInterval(interval);
                onComplete();
            }
        
            setText(fullText.substring(0,index));
            index++;
        
        },100);

        return ()=> clearInterval(interval);

    },[onComplete]);

    return(
        <div className="fixed inset-0 flex justify-center items-center flex-col bg-black">

            <div className="text-4xl font-mono font-bold mb-3">
                {text}
                <span className="animate-blink">|</span>
            </div>
            
            {
            //loading bar
            }
            <div className="w-[300px] h-1 rounded bg-gray-800 overflow-hidden">
                <div className="w-[40%] h-full shadow-[0_0_15px_#3b82f6] bg-blue-500 animate-loading-bar"></div>
            </div>

        </div>
    )
}