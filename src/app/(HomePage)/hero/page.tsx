import Link from "next/dist/client/link";
import heroimage1 from "./0d6a26ee4768b43b36067f2098c7bdfa.jpg";



export default function Hero() {
  const imgSrc1 = (heroimage1 && (heroimage1 as any).src) || heroimage1;

  return (
    <div className="w-auto flex flex-col md:flex-row m-0 rounded-2xl pr-5 pl-5">
     <div className="relative md:w-1/2 w-auto pt-10 flex flex-col justify-center p-10 md:mt-5 
      rounded-2xl overflow-hidden 
      bg-gradient-to-br from-white via-blue-50 to-indigo-100 
      shadow-[0_20px_60px_rgba(59,130,246,0.3)] 
      hover:shadow-[0_30px_80px_rgba(37,99,235,0.4)]">

 
  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-pink-300/10 to-indigo-400/20 
  blur-3xl opacity-70 animate-pulse pointer-events-none" />

  <div className="relative z-10 pl-10">
    <span className="text-blue-700 font-semibold uppercase text-sm tracking-widest block mb-3">
      Your bridge to better learning
    </span>

    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6 drop-shadow-sm">
      Find your <span className=" bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400">Class</span>.
    </h1>

    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-8 drop-shadow-sm">
      Build your <span className=" bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600">Future</span>.
    </h1>

    <p className="text-lg text-gray-700 mb-6 max-w-lg leading-relaxed">
      To connect students and schools across Myanmar — helping every learner find quality education that fits their needs and goals.
    </p>

    <i className="text-lg text-gray-600 mb-10 max-w-lg block">
      "We bridge the gap between students and opportunities.”
    </i>

    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
      <button className="cursor-pointer bg-gradient-to-r from-blue-700 to-indigo-600 
      hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-3 px-8 rounded-lg 
      shadow-lg hover:shadow-blue-400/40 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300">
        Browse Courses
      </button>

      <button className="cursor-pointer bg-white border border-gray-300 text-gray-700 
      hover:bg-gray-50 hover:border-blue-600 font-semibold py-3 px-8 rounded-lg 
      transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-200 shadow-sm hover:shadow-md">
        Sign Up
      </button>
    </div>
  </div>
</div>


 <div className=" md:w-1/2 w-auto flex flex-col md:flex-row items-start justify-between p-10 rounded-2xl 
  bg-gradient-to-br from-gray-900 via-gray-800 to-black border border-gray-700 shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)] 
  hover:shadow-[0_25px_60px_rgba(8,_112,_184,_0.9)] 
  hover:border-cyan-400/40 relative overflow-hidden md:mt-5"> 

 
    
    {/* 1. Glow effect background */}
    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-purple-500/10 blur-3xl opacity-50 pointer-events-none" />

    {/* 2. IMAGE SECTION (Now with a single image) */}
    <div className="relative w-full md:w-3/5 flex items-center justify-center **p-2** z-10">
        
        {/* Single image container - ensures it fills the space */}
        <div className="w-full h-full flex items-center justify-center group [perspective:1200px]">
    <img
        src={imgSrc1}
        alt="Main Album Cover"
        className="w-full h-full p-2 rounded-2xl 
        transform transition-all duration-700 
        hover:scale-105 
        shadow-[0_10px_30px_rgba(0,0,0,0.7)] 
        hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] 
        **object-cover** **aspect-square** group-hover:[transform:rotateY(6deg)]" 
    />
</div>
    </div>

    {/* 3. INFORMATION SECTION */}
    <div className="relative w-full md:w-2/5 p-4 md:pl-8 mt-6 md:mt-0 z-10">
        <h2 className="text-2xl font-bold text-cyan-400 mb-4 border-b border-cyan-400/30 pb-2">
            About Us
        </h2>
        <p className="text-gray-300 mb-3">
            ClassBridge connects students with schools and individual teachers by listing classes (online or in-person) with clear filters for budget, 
            level, subject, and mode. The platform focuses on straightforward onboarding for both students and schools, low operational cost, 
            and quick MVP launch.
        </p>
        <ul className="text-gray-400 text-sm space-y-2">
            <li><span className="font-semibold text-white">Created By:</span> ClassBridge </li>
            <li><span className="font-semibold text-white">Release Year:</span> 2025</li>
        </ul>
        <div className="flex justify-center">
        <Link href="/howitwork">
        <button className="mt-6 px-4 py-2 bg-cyan-600 text-white rounded-full hover:bg-cyan-500 transition-colors"
        >
         
            How it Work
          
        </button>
        </Link>
        
    </div>
</div>

  </div>
  </div>
  );
}
