export default function Home(){

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center p-3 md:p-4">
                <h1 className="bg-linear-to-r from-blue-500 to-gray-400 p-2 font-bold text-5xl md:text-7xl bg-clip-text text-transparent font-mono pb-4">
                    Hey, I'm Rishikesh k
                </h1>
                <p className="px-3 text-lg text-center w-full max-w-2xl md:max-w-3xl bg-linear-to-l from-red-400 to-white bg-clip-text text-transparent mb-4 mx-auto">
                    I’m a full-stack developer who loves crafting clean, scalable web
                    applications. My goal is to build solutions that offer both
                    exceptional performance and a delightful user experience.
                </p>
                <div className="py-3">
                    <button className="bg-blue-500 p-3 rounded mx-2 cursor-pointer transition-transform duration-300 hover:-translate-y-1.25">View Projects</button>
                    <button className="border border-red-500 rounded mx-2 p-3 transition-all duration-300 hover:bg-gradient-to-br from-red-600/10 via-red-600/40 to-red-600/10 hover:-translate-y-1.25 cursor-pointer">Contact Me</button>
                </div>
            </div>
        </div>
    )

}