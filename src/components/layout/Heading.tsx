import { ReactNode } from "react";

export default function Heading({ children }: { children: ReactNode }) {
   return (
      <>
         <h1 className="flex justify-center gap-1 sm:gap-2 lg:gap-3 my-3 sm:my-4 md:my-5 lg:my-6 2xl:my-8 xl:my-7 font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl 1">
            {children}
         </h1>
      </>
   );
}
