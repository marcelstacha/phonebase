export default function Splash() {
   return (
      <div className="relative flex justify-center items-center h-32 sm:h-40 md:h-52 lg:h-[15rem] 2xl:h-[24.5rem] xl:h-[20rem]">
         <img
            src="/line.svg"
            alt=""
            className="top-2 lg:-top-4 absolute opacity-90 w-64 sm:w-96 md:w-[30rem] lg:w-[38rem] 2xl:w-[64rem] xl:w-[50rem]"
         />

         <div className="z-20 relative flex flex-col items-start text-gray-900 text-left leading-none">
            <div className="flex items-center gap-2 sm:gap-3 xl:gap-5">
               <h1 className="p-0 font-semibold text-3xl sm:text-5xl md:text-6xl lg:text-7xl 2xl:text-8xl tracking-tight gradient">PhoneBase</h1>
               <img src="/logo.svg" alt="" className="w-7 sm:w-10 md:w-12 lg:w-14 2xl:w-20 xl:w-16" />
            </div>
            <p className="mt-1 p-0 font-medium text-[1rem] md:text-lg lg:text-xl 2xl:text-3xl sm:leading-5 md:leading-5">
               Online-Shop für <br />
               Smartphones & Foldables
            </p>
            <p className="p-0 text-[0.65rem] text-gray-900 sm:text-xs md:text-sm 2xl:text-xl leading-4">von Asus bis Xiaomi</p>
         </div>

         {/*
         <img
            src="/star.svg"
            alt=""
            className="top-5 md:top-8 lg:top-6 xl:top-10 left-4 sm:left-16 xl:left-36 absolute w-6 sm:w-8 lg:w-10 2xl:w-14 xl:w-12 animate-spin"
            style={{ animationDuration: "7s" }}
         />
         <img
            src="/star.svg"
            alt=""
            className="drop-shadow-[0_0px_12px_rgba(255,255,255,0.75)] w-3 sm:w-6 md:w-8 lg:w-9 2xl:w-12 xl:w-11 rotate-45"
         />

         <img
            src="/star.svg"
            alt=""
            className="top-6 sm:top-12 lg:top-6 2xl:top-16 xl:top-10 right-7 sm:right-12 md:right-14 lg:right-12 2xl:right-20 xl:right-16 absolute w-8 sm:w-10 md:w-12 lg:w-16 2xl:w-28 xl:w-24 animate-spin"
            style={{ animationDuration: "13s" }}
         />
         */}
      </div>
   );
}
