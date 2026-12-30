import React from 'react'
import { Loader2Icon } from 'lucide-react'

const ScreenLoader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col justify-center items-center bg-[#0B1220]">

      {/* Loader */}
      <div className="relative flex justify-center items-center">

        <div className="absolute w-20 h-20 rounded-full border-4 border-white/10"></div>

        <div className="w-20 h-20 rounded-full border-4 border-transparent border-t-green-500 animate-spin"></div>

        <Loader2Icon
          size={32}
          className="absolute text-green-400 animate-pulse"
        />

      </div>

      {/* Loading Text */}
      <h2 className="mt-7 text-white text-xl font-bold tracking-wider">
        PUNJAB <span className="text-green-400">FOOTBALL</span>
      </h2>

      <p className="mt-2 text-sm text-gray-400 tracking-widest">
        LOADING...
      </p>

      {/* Loading Bar */}
      <div className="w-40 h-1 bg-white/10 rounded-full mt-6 overflow-hidden">

        <div className="h-full w-1/2 bg-green-500 rounded-full animate-pulse"></div>

      </div>

    </div>
  )
}

export default ScreenLoader