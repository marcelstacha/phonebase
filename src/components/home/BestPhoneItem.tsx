import { BatteryFull, Feather, FoldHorizontal, Maximize2, Minimize2, Zap } from "lucide-react";
import { ReactNode, useMemo } from "react";
import { NavLink } from "react-router-dom";
import PhoneProps from "../../interfaces/PhoneProps";

interface BestPhoneItemProps {
   item: PhoneProps[] | null | undefined;
   category: "battery" | "biggest" | "smallest" | "lightest" | "fastest" | "thinnest";
}

export default function BestPhoneItem({ category, item }: BestPhoneItemProps) {
   const count = item?.length ?? 0;

   const bestPhoneId = useMemo(() => {
      return Math.floor(Math.random() * count);
   }, [count]);

   if (!item || count === 0) {
      return null;
   }

   const phone = item[bestPhoneId];

   let text: string[];
   let val: number;
   let unit: string;
   let icon: ReactNode;
   let front: boolean;

   const iconClass =
      "w-4 sm:w-[22px] sm:h-[22px] h-4 text-white hidden lg:block group-hover:text-accent [filter:drop-shadow(0_0px_3px_rgba(0,0,0,0.5))_drop-shadow(0_0px_5px_rgba(0,0,0,0.5))_drop-shadow(0_0px_26px_rgba(0,0,0,0.33))_drop-shadow(0_0px_36px_rgba(0,0,0,0.33))]";

   switch (category) {
      case "battery":
         text = ["Größter", "Akku"];
         val = phone.battery;
         unit = "mAh";
         icon = <BatteryFull className={iconClass} />;
         front = false;
         break;

      case "lightest":
         text = ["Geringstes", "Gewicht"];
         val = phone.weight;
         unit = "g";
         icon = <Feather className={iconClass} />;
         front = false;
         break;

      case "biggest":
         text = ["Größtes", "Display"];
         val = phone.screen;
         unit = '"';
         icon = <Maximize2 className={iconClass} />;
         front = true;
         break;

      case "smallest":
         text = ["Kleinstes", "Display"];
         val = phone.screen;
         unit = '"';
         icon = <Minimize2 className={iconClass} />;
         front = true;
         break;

      case "thinnest":
         text = ["Dünnstes", "Gehäuse"];
         val = phone.dimensions.depth;
         unit = "mm";
         icon = <FoldHorizontal className={iconClass} />;
         front = false;
         break;

      case "fastest":
         text = ["Schnellstes", "Laden"];
         val = phone.charging;
         unit = "W";
         icon = <Zap className={iconClass} />;
         front = false;
         break;
   }

   return (
      <>
         <NavLink to={`/phonedetail/${phone.id}`}>
            <button className="group relative hover:bg-gray-200 hover:brightness-105 p-2 sm:p-4 lg:p-5 xl:p-6 sm:pt-3 border border-gray-900 rounded-lg w-full overflow-hidden transition duration-200 cursor-pointer">
               <div className="relative flex lg:flex-row flex-col justify-center items-center lg:bg-gray-900 m-auto lg:mb-6 p-6 sm:px-0 sm:py-1 rounded-full lg:w-full h-12 sm:h-auto sm:size-fit lg:text-white">
                  <span className="left-0 absolute pl-4">{icon}</span>
                  <div className="flex lg:flex-row flex-col items-center lg:gap-1 text-center">
                     <div className="flex items-center gap-1">
                        <span className="p-0 w-auto font-bold text-xs sm:text-base lg:text-base leading-1">{text[0]}</span>
                        <span className="p-0 lg:p-0 w-auto font-bold text-xs sm:text-base lg:text-base leading-none">{text[1]}</span>
                        <span className="hidden lg:block p-0 w-auto font-bold text-sm sm:text-sm lg:text-base leading-none">:</span>
                     </div>
                     <span className="flex flex-row bg-gray-900 lg:bg-transparent lg:m-0 my-1 lg:mt-[1px] lg:ml-[3px] px-3 md:px-4 lg:px-0 py-0.5 lg:pb-[2px] rounded-full font-normal text-accent text-md sm:text-base lg:text-lg price">
                        {val}
                        <div className="pl-[0.125rem] tracking-wider">{unit}</div>
                     </span>
                  </div>
                  <span className="right-0 absolute pr-4">{icon}</span>
               </div>
               <div className="hidden sm:block relative m-auto my-2 lg:my-4 xl:my-5 w-fit">
                  <img
                     alt={`${phone.brand} ${phone.name}`}
                     src={`${phone.img}-${front ? "2" : "1"}.jpg`}
                     className="max-h-20 lg:max-h-40 xl:max-h-52 object-contain"
                  />
               </div>
               <hr className="sm:hidden block bg-gray-900 m-1 mb-2 h-[2px]" />
               <span className="flex flex-col justify-center p-0 h-12 sm:h-auto">
                  <div className="font-bold text-base min-[500px]:text-lg sm:text-xl md:text-2xl lg:text-3xl truncate transition-all">
                     {phone.brand}
                  </div>
                  <div className="px-1 font-medium text-[0.75rem] min-[500px]:text-base sm:text-lg md:text-xl lg:text-2xl truncate transition-all">
                     {phone.name}
                  </div>
               </span>
            </button>
         </NavLink>
      </>
   );
}
