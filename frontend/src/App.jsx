import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About  from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

export default function App(){

    return (
      <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
        
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Footer />

      </div>
    )

}



































/*
export default function App(){

  return <>
 
    <h1 className="text-sm font-black text-center">Grids</h1>

    <div className="flex-center">
      <div className="bg-black text-amber-50">1</div>
      <div className="bg-pink-600 ">2</div>
    </div>

    <h1 className="text-change bg-red-300 text-4xl font-black">hi</h1>

    {/*applies without using the class this is base }
    <h1>color base for h1 is red</h1>
    <h1>therefore it appears in red color</h1>


    <button className="custom-btn hover:bg-black text-red">
      click me
    </button>

    <div className="p-2 bg-mist-300 m-2 flex flex-col md:flex-row">
      <div className="bg-amber-300">1</div>
      <div className="bg-blue-500">2</div>
      <div className="bg-yellow-500">3</div>
    </div>

  </>

}*/