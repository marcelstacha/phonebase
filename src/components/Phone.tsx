import { useState } from "react";
import { NavLink } from "react-router-dom";
import PhoneProps from "../interfaces/PhoneProps";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { formatPrice } from "../utils/utils";
import CartButton from "./ui/CartButton";
import HeartIcon from "./ui/HeartIcon";

export default function Phone({ id, img, name, brand, price }: PhoneProps) {
   const [imageToggle, setImageToggle] = useState(false);

   const user = useAuthStore((state) => state.user);
   const addToCart = useCartStore((state) => state.addToCart);

   function handleAdd(id: number, e: React.MouseEvent<HTMLButtonElement>) {
      e.preventDefault();
      e.stopPropagation();
      addToCart(id);
   }

   return (
      <>
         <div
            className="group relative flex flex-col bg-white group-hover:shadow-[0_0px_14px_rgba(0,0,0,0.3)] hover:brightness-105 px-1 sm:px-2 pt-4 sm:pt-4 pb-1 sm:pb-2 border border-gray-900 rounded-md sm:rounded-xl w-full active:scale-[0.96] has-[button:active]:scale-100 transition-all duration-100 will-change-transform"
            onMouseEnter={() => setImageToggle(true)}
            onMouseLeave={() => setImageToggle(false)}
         >
            <span className="flex flex-row-reverse p-0">{user && <HeartIcon id={id} />}</span>
            <NavLink to={`/phonedetail/${id}`} className="flex flex-col">
               <img src={`${img}-1.jpg`} className="hidden" alt="" />
               <img src={`${img}-2.jpg`} className="hidden" alt="" />
               <img
                  src={`${img}-${imageToggle ? "2" : "1"}.jpg`}
                  alt={`${brand} ${name}`}
                  className="m-auto sm:mt-2 lg:mt-3 2xl:mt-7 mb-3 sm:mb-2 px-1 h-[7.5rem] 2xl:h-56 xl:h-36 object-contain transition"
               />
               <span className="md:my-2 mb-1 p-0">
                  <span className="flex flex-col justify-center items-center gap-0 p-0">
                     <div className="font-bold lg:text-[1.05rem] xl:text-[1.21rem] text-base leading-1 transition-all">{brand}</div>
                     <div className="-mt-1 sm:mt-0 overflow-hidden font-medium text-[0.75rem] min-[400px]:text-[0.9rem] lg:text-[1.05rem] xl:text-[1.21rem] sm:text-base md:text-base truncate sm:leading-4 whitespace-nowrap transition-all">
                        {name}
                     </div>
                  </span>
                  <div className="mt-1 sm:mt-2 text-sm md:text-base xl:text-lg text-center transition-all price">{formatPrice(price)}</div>
               </span>
               {/* 1.0417 kehrwert von scale-[0.96] - click-fläche bleibt gleich groß*/}
               <span className="absolute inset-0 group-active:scale-[1.0417] group-has-[button:active]:scale-100 transition-transform duration-100" />{" "}
            </NavLink>
            <CartButton handleAdd={handleAdd} id={id} />
         </div>
      </>
   );
}
