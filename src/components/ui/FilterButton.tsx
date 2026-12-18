import { MouseEventHandler, ReactNode } from "react";

interface FilterButtonProps {
   children: ReactNode;
   value: string;
   label: string;
   filterBy: string;
   filterHandler: MouseEventHandler<HTMLButtonElement>;
}

export default function FilterButton({ children, label, value, filterBy, filterHandler }: FilterButtonProps) {
   function getStyle() {
      const isActive = filterBy === value;
      const baseStyle = `border border-gray-900 px-[0.40rem] 2xl:py-3 ${isActive ? "bg-accent hover:bg-gray-700 hover:text-white" : "hover:bg-gray-200 bg-white"} text-gray-900 text-xs sm:text-base md:px-3 lg:px-4 max-[350px]:px-1 `;
      return baseStyle;
   }

   const style = getStyle();

   return (
      <>
         <button
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={filterBy === value}
            className={style}
            onClick={(e) => filterHandler(e)}
            value={value}
         >
            {children}
         </button>
      </>
   );
}
