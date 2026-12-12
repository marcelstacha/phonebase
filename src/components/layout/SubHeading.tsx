import type { ReactNode } from "react";

export default function SubHeading({ children }: { children: ReactNode }) {
   return (
      <>
         <div className="pb-5 lg:pb-8 font-bold text-xl sm:text-2xl lg:text-2xl">{children}</div>
      </>
   );
}
