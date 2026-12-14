import type { ReactNode } from "react";

export default function SubHeading({ children }: { children: ReactNode }) {
   return (
      <>
         <h2 className="pb-5 lg:pb-8 font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl">{children}</h2>
      </>
   );
}
